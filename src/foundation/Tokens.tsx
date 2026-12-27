import { tokens, styles } from "../tokens";
const primitive = (k: string) =>
  /^(primitives|font|spacing|border radius)\//.test(k);
export function Palette({ semantic = false }: { semantic?: boolean }) {
  const list = tokens.filter(([k]) => primitive(k) !== semantic);
  const groups = [
    ...new Set(
      list.map(([k]) =>
        k
          .split("/")
          .slice(0, k.startsWith("primitives") ? 2 : 1)
          .join("/"),
      ),
    ),
  ];
  return (
    <main className="library">
      <small>BUDGERA · {list.length} ПЕРЕМЕННЫХ</small>
      <h1>{semantic ? "Семантические токены" : "Базовые токены"}</h1>
      {groups.map((group) => (
        <section key={group}>
          <h2>{group}</h2>
          <div className="swatches">
            {list
              .filter(([k]) => k.startsWith(group + "/"))
              .map(([k, key, v]) => {
                const value = getComputedStyle(document.documentElement)
                  .getPropertyValue(key)
                  .trim();
                return (
                  <article key={key}>
                    {value.startsWith("#") ? (
                      <div className="swatch">
                        <div style={{ background: "var(" + key + ")" }} />
                      </div>
                    ) : (
                      <div className="measure">
                        <i
                          style={{ width: value.endsWith("px") ? value : 0 }}
                        />
                      </div>
                    )}
                    <strong>{k}</strong>
                    <code>{value}</code>
                    {String(v).startsWith("var(") && (
                      <small>
                        →{" "}
                        {
                          tokens.find(
                            (t) => String(v) === "var(" + t[1] + ")",
                          )?.[0]
                        }
                      </small>
                    )}
                  </article>
                );
              })}
          </div>
        </section>
      ))}
    </main>
  );
}
export function Typography() {
  return (
    <main className="library">
      <small>BUDGERA · {styles.length} СТИЛЯ</small>
      <h1>Типографика</h1>
      {styles.map(([name, font]) => (
        <div className="typeRow" key={name}>
          <div>
            {name}
            <small>{font}</small>
          </div>
          <span style={{ font: "var(--type-" + name.replace("/", "-") + ")" }}>
            {name.startsWith("amounts")
              ? "19 120 ₽ · 8 500 ₽"
              : "Расходы за сентябрь · Budgera"}
          </span>
        </div>
      ))}
    </main>
  );
}
