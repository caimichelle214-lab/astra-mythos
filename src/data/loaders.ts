import glossaryData from '../../data/editorial/glossary.json';
import type {
  AssetsDocument,
  CharactersDocument,
  ConstellationEditorialDocument,
  ConstellationsDocument,
  GlossaryDocument,
  RelationsDocument,
  SourcesDocument,
  StarsDocument,
} from '../types/data';

type JsonModule<T> = { default: T };

async function unwrap<T>(modulePromise: Promise<JsonModule<T>>): Promise<T> {
  const module = await modulePromise;
  return module.default;
}

/**
 * All normalized archive files are loaded through this layer. Keeping the
 * imports here means components never need to know where the JSON lives, and
 * Vite can code-split the large star catalogue away from the homepage.
 */
export function loadConstellations(): Promise<ConstellationsDocument> {
  return unwrap<ConstellationsDocument>(
    import('../../data/normalized/constellations.json'),
  );
}

export function loadStars(): Promise<StarsDocument> {
  return unwrap<StarsDocument>(import('../../data/normalized/stars.json'));
}

export function loadCharacters(): Promise<CharactersDocument> {
  return unwrap<CharactersDocument>(
    import('../../data/normalized/characters.json'),
  );
}

export function loadRelations(): Promise<RelationsDocument> {
  return unwrap<RelationsDocument>(
    import('../../data/normalized/relations.json'),
  );
}

export function loadSources(): Promise<SourcesDocument> {
  return unwrap<SourcesDocument>(import('../../data/normalized/sources.json'));
}

export function loadGlossary(): Promise<GlossaryDocument> {
  return Promise.resolve(glossaryData as GlossaryDocument);
}

export function loadAssets(): Promise<AssetsDocument> {
  return unwrap<AssetsDocument>(import('../../data/normalized/assets.json'));
}

export function loadConstellationEditorial(): Promise<ConstellationEditorialDocument> {
  return unwrap<ConstellationEditorialDocument>(
    import('../../data/editorial/constellation_details.json'),
  );
}

export interface HomepageData {
  constellations: ConstellationsDocument;
  characters: CharactersDocument;
  relations: RelationsDocument;
}

export function loadHomepageData(): Promise<HomepageData> {
  return Promise.all([loadConstellations(), loadCharacters(), loadRelations()]).then(
    ([constellations, characters, relations]) => ({
      constellations,
      characters,
      relations,
    }),
  );
}

export interface MapData {
  constellations: ConstellationsDocument;
  stars: StarsDocument;
}

export function loadMapData(): Promise<MapData> {
  return Promise.all([loadConstellations(), loadStars()]).then(
    ([constellations, stars]) => ({ constellations, stars }),
  );
}

export interface DetailData {
  constellations: ConstellationsDocument;
  stars: StarsDocument;
  characters: CharactersDocument;
  relations: RelationsDocument;
  sources: SourcesDocument;
  editorial: ConstellationEditorialDocument;
}

export function loadDetailData(): Promise<DetailData> {
  return Promise.all([
    loadConstellations(),
    loadStars(),
    loadCharacters(),
    loadRelations(),
    loadSources(),
    loadConstellationEditorial(),
  ]).then(([constellations, stars, characters, relations, sources, editorial]) => ({
    constellations,
    stars,
    characters,
    relations,
    sources,
    editorial,
  }));
}

export interface MythologyData {
  constellations: ConstellationsDocument;
  characters: CharactersDocument;
  relations: RelationsDocument;
  sources: SourcesDocument;
}

export function loadMythologyData(): Promise<MythologyData> {
  return Promise.all([
    loadConstellations(),
    loadCharacters(),
    loadRelations(),
    loadSources(),
  ]).then(([constellations, characters, relations, sources]) => ({
    constellations,
    characters,
    relations,
    sources,
  }));
}

export interface LabData {
  constellations: ConstellationsDocument;
  stars: StarsDocument;
  sources: SourcesDocument;
}

export function loadLabData(): Promise<LabData> {
  return Promise.all([loadConstellations(), loadStars(), loadSources()]).then(
    ([constellations, stars, sources]) => ({ constellations, stars, sources }),
  );
}

export interface AboutData {
  constellations: ConstellationsDocument;
  sources: SourcesDocument;
  glossary: GlossaryDocument;
}

export function loadAboutData(): Promise<AboutData> {
  return Promise.all([loadConstellations(), loadSources(), loadGlossary()]).then(
    ([constellations, sources, glossary]) => ({ constellations, sources, glossary }),
  );
}
