import { DESIGN_TOOLS, SITE } from '../data'

export default function Design() {
  return (
    <section className="section page">
      <p className="eyebrow">智能设计</p>
      <h1>内部评审用的设计工具</h1>
      <p className="lead">
        原站这一栏跳到外部工具。这里改成站内说明，按钮仍可打开现有工具。以后要换成自己的地址，改 src/data.js 里的 toolUrl。
      </p>
      <div className="grid four">
        {DESIGN_TOOLS.map((item) => (
          <article key={item.title} className="card">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <a className="btn" href={SITE.toolUrl} target="_blank" rel="noreferrer">
        打开现有工具
      </a>
    </section>
  )
}
