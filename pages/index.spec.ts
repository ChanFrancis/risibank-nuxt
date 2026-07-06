import { mount } from '@vue/test-utils'
import index from '@/pages/index.vue'
import { describe, it, expect, vi } from 'vitest'

// Mock du store
vi.mock('@/stores/stickerStore', () => {
  return {
    useStickerStore: () => ({
      stickers: [
        { id: 1, name: 'sticker 1' },
        { id: 2, name: 'sticker 2' },
        { id: 3, name: 'sticker 3' },
      ],
      fetchStickers: vi.fn(),
    }),
  };
})

describe('index.vue', () => {
  it('should update displayedStickers to only stickers with id 1 when MoreButton is clicked', async () => {
    const wrapper = mount(index);

    // Attendre le rendu (onMounted)
    await wrapper.vm.$nextTick();
    await new Promise(resolve => setTimeout(resolve, 0)); // attendre l'effet du fetch async

    // Trouver le bouton
    const button = wrapper.findComponent({ name: 'MoreButton' });
    expect(button.exists()).toBe(true);

    // Simuler le clic
    await button.trigger('click');

    // Vérifier que tous les stickers affichés ont id === 1
    const displayed = wrapper.vm.displayedStickers;
    expect(displayed.length).toBeGreaterThan(0);
    expect(displayed.every((s: any) => s.id === 1)).toBe(true);
  });
});
