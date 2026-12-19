import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { modules } from './data/modules';
import { AssetEditorPage } from './pages/AssetEditorPage';
import { CivilizationsPage } from './pages/CivilizationsPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExportPage } from './pages/ExportPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { LibraryPage } from './pages/LibraryPage';
import { MapEditorPage } from './pages/MapEditorPage';
import { ModulePage } from './pages/ModulePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SettingsPage } from './pages/SettingsPage';
import { TerrainEditorPage } from './pages/TerrainEditorPage';
import { TextureStudioPage } from './pages/TextureStudioPage';
import { useStudioStore } from './store/useStudioStore';
import { categoryByModule } from './utils/assetFactory';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="civilisations" element={<CivilizationsPage />} />
        <Route path="bibliotheque" element={<LibraryPage />} />
        <Route path="exportation" element={<ExportPage />} />
        <Route path="textures" element={<TextureStudioPage />} />
        <Route path="terrains" element={<TerrainEditorPage />} />
        <Route path="cartes" element={<MapEditorPage />} />
        <Route path="generation" element={<GeneratorPage />} />
        <Route path="editeur/:id" element={<AssetEditorPage />} />
        {modules.filter((module) => categoryByModule[module.id]).map((module) => (
          <Route key={module.id} path={module.path.slice(1)} element={<ModulePage module={module} />} />
        ))}
        <Route path="parametres" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  const hydrate = useStudioStore((state) => state.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
