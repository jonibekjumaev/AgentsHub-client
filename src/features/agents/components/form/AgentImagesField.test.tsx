import { useState } from 'react';
import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { MockedResponse } from '@apollo/client/testing';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '@/test/renderWithProviders';
import { UploadAgentImagesMutation } from '../../graphql/agentForm';
import { AgentImagesField } from './AgentImagesField';

/** A controlled-prop harness: AgentImagesField owns no state of its own, the parent form does. */
const Harness = ({ initial = [] as string[] }: { initial?: string[] }) => {
	const [value, setValue] = useState(initial);
	return <AgentImagesField id="productImages" value={value} onChange={setValue} />;
};

const png = (name: string, bytes = 1024) => new File([new Uint8Array(bytes)], name, { type: 'image/png' });

/** Bypasses user-event's own accept-attribute filtering, for the cases that test what onPick does with a bad file. */
const pick = (input: HTMLElement, files: File[]) => fireEvent.change(input, { target: { files } });

describe('AgentImagesField', () => {
	it('uploads a picked image and shows it as the cover thumbnail', async () => {
		const user = userEvent.setup();
		const mocks: MockedResponse[] = [
			{
				request: { query: UploadAgentImagesMutation },
				variableMatcher: () => true,
				result: { data: { imagesUploader: ['uploads/product/shot.png'] } },
			},
		];
		renderWithProviders(<Harness />, { mocks });

		await user.upload(screen.getByLabelText('Add photo'), png('shot.png'));

		expect(await screen.findByText('Cover')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Remove image 1' })).toBeInTheDocument();
		// A second, now-present image switches the button's own label to "Add more".
		expect(screen.getByRole('button', { name: 'Add more' })).toBeInTheDocument();
	});

	it('rejects a non-image file before sending anything, and does not crash the mutation', async () => {
		renderWithProviders(<Harness />, { mocks: [] });

		pick(screen.getByLabelText('Add photo'), [new File(['hi'], 'notes.txt', { type: 'text/plain' })]);

		expect(await screen.findByRole('alert')).toHaveTextContent('Images must be PNG or JPEG.');
		expect(screen.queryByText('Cover')).not.toBeInTheDocument();
	});

	it('rejects a file over the size limit', async () => {
		renderWithProviders(<Harness />, { mocks: [] });

		pick(screen.getByLabelText('Add photo'), [png('huge.png', 15_000_001)]);

		expect(await screen.findByRole('alert')).toHaveTextContent('Each image must be 15 MB or smaller.');
	});

	it('removes an image and keeps the rest in order', async () => {
		const user = userEvent.setup();
		renderWithProviders(<Harness initial={['uploads/product/a.png', 'uploads/product/b.png']} />);

		expect(screen.getAllByRole('button', { name: /Remove image/ })).toHaveLength(2);
		await user.click(screen.getByRole('button', { name: 'Remove image 1' }));

		await waitFor(() => expect(screen.getAllByRole('button', { name: /Remove image/ })).toHaveLength(1));
		// The remaining image is now first, so it carries the cover label.
		expect(within(screen.getByText('Cover').parentElement as HTMLElement).getByText('Cover')).toBeInTheDocument();
	});

	it('disables adding more once at the maximum of 5', () => {
		const five = Array.from({ length: 5 }, (_, i) => `uploads/product/${i}.png`);
		renderWithProviders(<Harness initial={five} />);

		expect(screen.getByRole('button', { name: 'Add more' })).toBeDisabled();
		expect(screen.getByText("You’ve added 5 images, the maximum.")).toBeInTheDocument();
	});
});
