import { Link } from 'react-router-dom';
import type {
  BilingualText,
  Character,
  ConstellationProfile,
  Relation,
  SourceRecord,
} from '../../types/data';
import { pickBilingual, useLanguage } from '../../i18n/LanguageContext';
import { glossaryCharacterName } from '../../lib/glossary';
import { useMythologyCopy } from '../../i18n/mythology';
import { characterTypeLabel } from '../../i18n/detail';
import {
  constellationName,
  otherCharacterId,
  relationCategory,
  relationCategoryColor,
  relationCategoryLabel,
  relationTypeLabel,
  relationsForCharacter,
  resolveSources,
} from '../../lib/mythology';

interface CharacterProfileProps {
  character: Character;
  charactersById: Map<string, Character>;
  relations: Relation[];
  relationshipTypes: Record<string, BilingualText>;
  constellationsById: Map<string, ConstellationProfile>;
  sourcesById: Map<string, SourceRecord>;
  mode: 'archive' | 'graph';
  onClose?: () => void;
  onSelectCharacter?: (id: string) => void;
}

export function CharacterProfile({
  character,
  charactersById,
  relations,
  relationshipTypes,
  constellationsById,
  sourcesById,
  mode,
  onClose,
  onSelectCharacter,
}: CharacterProfileProps) {
  const { language } = useLanguage();
  const t = useMythologyCopy();
  const incident = relationsForCharacter(character.id, relations);
  const sourceRecords = resolveSources(character.sourceRefs, sourcesById);
  const constellations = character.constellationIds
    .map((id) => constellationsById.get(id))
    .filter((profile): profile is ConstellationProfile => Boolean(profile));

  const displayName = glossaryCharacterName(
    character.id,
    language,
    pickBilingual(character.names, language),
  );

  const relatedName = (relation: Relation) => {
    const otherId = otherCharacterId(relation, character.id);
    const other = charactersById.get(otherId);
    return other
      ? glossaryCharacterName(
          other.id,
          language,
          pickBilingual(other.names, language),
        )
      : otherId;
  };

  return (
    <aside className="character-profile" aria-labelledby="character-profile-name">
      <div className="character-profile__topline">
        <p className="eyebrow">{t('profileEyebrow')}</p>
        {onClose ? (
          <button
            type="button"
            className="character-profile__close"
            aria-label={t('closeProfile')}
            onClick={onClose}
          >
            ×
          </button>
        ) : null}
      </div>

      <header className="character-profile__header">
        <h2 id="character-profile-name">{displayName}</h2>
        <p className="character-profile__secondary">
          {language === 'zh-Hans'
            ? character.names.en
            : character.names['zh-Hans'] ?? character.names.en}
        </p>
        <p className="character-profile__epithet">
          {pickBilingual(character.epithet, language)}
        </p>
        <div className="character-profile__badges">
          <span className="myth-badge">{characterTypeLabel(character.type, language)}</span>
        </div>
      </header>

      <p className="character-profile__summary">
        {pickBilingual(character.summary, language)}
      </p>

      <section className="character-profile__section" aria-labelledby="profile-role">
        <h3 id="profile-role">{t('role')}</h3>
        <p>{characterTypeLabel(character.type, language)}</p>
      </section>

      <section className="character-profile__section" aria-labelledby="profile-names">
        <h3 id="profile-names">{t('alternativeNames')}</h3>
        <dl className="character-profile__names">
          <div>
            <dt>{language === 'zh-Hans' ? '英文' : 'English'}</dt>
            <dd>{character.names.en}</dd>
          </div>
          <div>
            <dt>{language === 'zh-Hans' ? '中文' : 'Chinese'}</dt>
            <dd>{character.names['zh-Hans'] ?? '—'}</dd>
          </div>
          <div>
            <dt>{t('epithet')}</dt>
            <dd>{pickBilingual(character.epithet, language)}</dd>
          </div>
        </dl>
      </section>

      <section className="character-profile__section" aria-labelledby="profile-constellations">
        <h3 id="profile-constellations">{t('associatedConstellations')}</h3>
        <div className="myth-chip-row">
          {constellations.map((profile) => (
            <Link
              className="myth-chip"
              to={profile.route}
              key={profile.id}
            >
              {constellationName(profile, language)}
            </Link>
          ))}
        </div>
      </section>

      {incident.length > 0 ? (
        <section className="character-profile__section" aria-labelledby="profile-relationships">
          <h3 id="profile-relationships">
            {t('recordedRelationships')}{' '}
            <span className="character-profile__count">{incident.length}</span>
          </h3>
          <ul className="profile-relationship-list">
            {incident.map((relation) => {
              const other = charactersById.get(
                otherCharacterId(relation, character.id),
              );
              const category = relationCategory(relation.type);
              return (
                <li key={relation.id} className="profile-relationship">
                  <div className="profile-relationship__head">
                    <span
                      className="myth-category-dot"
                      style={{ backgroundColor: relationCategoryColor(relation.type) }}
                      aria-hidden="true"
                    />
                    <span className="myth-badge">
                      {relationCategoryLabel(category, language)}
                    </span>
                    <span className="myth-badge myth-badge--muted">
                      {relationTypeLabel(relation.type, relationshipTypes, language)}
                    </span>
                  </div>
                  <p className="profile-relationship__label">
                    {pickBilingual(relation.label, language)}
                  </p>
                  {other ? (
                    mode === 'graph' && onSelectCharacter ? (
                      <button
                        type="button"
                        className="text-link text-link--button"
                        onClick={() => onSelectCharacter(other.id)}
                      >
                        {relatedName(relation)} →
                      </button>
                    ) : (
                      <Link
                        className="text-link"
                        to={`/mythology?character=${other.id}`}
                      >
                        {relatedName(relation)} →
                      </Link>
                    )
                  ) : (
                    <span className="myth-muted">{relatedName(relation)}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {sourceRecords.length > 0 ? (
        <section className="character-profile__section" aria-labelledby="profile-sources">
          <h3 id="profile-sources">{t('sources')}</h3>
          <ul className="profile-source-list">
            {sourceRecords.map((source) => (
              <li key={source.id}>
                {source.url ? (
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.title}
                  </a>
                ) : (
                  source.title
                )}
                {source.locator ? (
                  <span className="myth-muted"> · {source.locator}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="character-profile__actions">
        {mode === 'archive' ? (
          <Link
            className="button button--small"
            to={`/connections?character=${character.id}`}
          >
            {t('findInGraph')} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <Link
            className="button button--small"
            to={`/mythology?character=${character.id}`}
          >
            {t('openArchive')} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </aside>
  );
}
