import { moduleMeta, type ModuleId } from '../../app/moduleRegistry';

export function WorkspaceHeader({ active }: { active: ModuleId }) {
  const meta = moduleMeta[active];
  return (
    <section className="workspace-header">
      <div>
        <span className="eyebrow">萌衣数创</span>
        <h1>{meta.headline}</h1>
        <p>{meta.summary}</p>
      </div>
      <div className="status-pills">
        {meta.chips.map((chip) => <span key={chip}>{chip}</span>)}
      </div>
    </section>
  );
}

