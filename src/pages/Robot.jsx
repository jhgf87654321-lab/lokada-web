import { ABOUT } from '../data'

export default function Robot() {
  return (
    <section className="section page narrow">
      <p className="eyebrow">机器人服装</p>
      <h1>为机器人与数字角色定制可穿着服装。</h1>
      <p className="lead">
        结合三维时装与数字服装能力，为机器人、虚拟角色和演出场景提供可落地的服装开发方案。
      </p>
      <div className="grid four" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 32 }}>
        {ABOUT.blocks.slice(0, 2).map((item) => (
          <article key={item.title} className="card">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
