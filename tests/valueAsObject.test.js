import { render } from '@testing-library/svelte';
import Svelecte from '$lib/Svelecte.svelte';
import { sleep } from './_helpers';

describe('valueAsObject', () => {
  it('does not duplicate initial multiple selection in non-strict mode', async () => {
    const options = [
      { id: 1, text: 'one' },
      { id: 2, text: 'two' },
      { id: 3, text: 'three' }
    ];
    const { container } = render(Svelecte, {
      options,
      value: [options[0], options[1], options[2]],
      multiple: true,
      valueAsObject: true,
      strictMode: false,
      name: 'my-input'
    });

    await sleep(50);

    const selected = [...container.querySelectorAll('select option')].map(opt => opt.value);
    expect(selected).toEqual(['1', '2', '3']);
  });
});
