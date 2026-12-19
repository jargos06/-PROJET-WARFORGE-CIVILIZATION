import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { useSettingsStore } from '../store/useSettingsStore';
import { useStudioStore } from '../store/useStudioStore';
import { createAsset } from '../utils/assetFactory';

vi.mock('../components/ModelViewer', () => ({ ModelViewer: () => null }));
vi.mock('../components/MapViewer', () => ({ MapViewer: () => null }));

function renderAt(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('navigation du studio', () => {
  beforeEach(() => {
    localStorage.clear();
    useStudioStore.setState({ assets: [], civilizations: [], hydrated: true });
    useSettingsStore.setState({ sidebarCollapsed: false });
  });

  it('affiche le tableau de bord', () => {
    renderAt();
    expect(screen.getByRole('heading', { name: 'WARFORGE CIVILIZATION' })).toBeInTheDocument();
  });

  it('navigue vers les civilisations', async () => {
    const user = userEvent.setup();
    renderAt();
    await user.click(screen.getAllByRole('link', { name: /Civilisations/ })[0]);
    expect(await screen.findAllByRole('heading', { name: 'Civilisations' })).not.toHaveLength(0);
  });

  it('modifie une préférence persistante', async () => {
    const user = userEvent.setup();
    renderAt('/parametres');
    const toggle = screen.getByRole('switch', { name: 'Réduire la barre latérale' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(useSettingsStore.getState().sidebarCollapsed).toBe(true);
  });

  it('recherche dans la bibliothèque', async () => {
    const user = userEvent.setup();
    const asset = createAsset('unite');
    asset.name = 'Soldat test';
    useStudioStore.setState({ assets: [asset] });
    renderAt('/bibliotheque');
    expect(screen.getByText('Soldat test')).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText('Rechercher un nom, une collection…'), 'introuvable');
    expect(screen.getByText('Aucun asset ne correspond à ces filtres.')).toBeInTheDocument();
  });
});
