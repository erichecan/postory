export const metadata = {
  title: "PoStory Atelier · 东方设计工作台",
  description: "PoStory 高定女装内容运营演示工作台：以东方意象、当代结构与克制留白组织市场选题、内容制作和整月推广。",
};

export default function AtelierDemoPage() {
  return (
    <main className="atelier-demo-frame">
      <iframe
        src="/demo/atelier/workbench.html"
        title="PoStory Atelier 东方设计工作台"
        allow="clipboard-read; clipboard-write"
      />
      <style>{`
        .atelier-demo-frame { position: fixed; inset: 0; z-index: 100; margin: 0; background: #f1eee5; }
        .atelier-demo-frame iframe { display: block; width: 100%; height: 100%; border: 0; }
      `}</style>
    </main>
  );
}
