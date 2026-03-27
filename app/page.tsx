export default function Page() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a, #1e3a8a)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1000,
          background: 'white',
          borderRadius: 16,
          boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
          padding: 30,
        }}
      >
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: '#666' }}>顧客名</div>
          <div style={{ fontSize: 18, fontWeight: 'bold' }}>
            株式会社ニップコーポレーション
          </div>
        </div>

        <h1
          style={{
            fontSize: 28,
            marginBottom: 10,
            color: '#1a1a1a',
          }}
        >
          図面価格抽出ツール
        </h1>

        <p
          style={{
            color: '#666',
            marginBottom: 20,
          }}
        >
          図面テキストを貼り付けるだけで、製品・電源・機器を自動抽出します
        </p>

        <textarea
          style={{
            width: '100%',
            height: 300,
            padding: 16,
            fontSize: 14,
            borderRadius: 10,
            border: '1px solid #ddd',
            outline: 'none',
            resize: 'none',
          }}
          placeholder="ここに図面テキストを貼り付けてください"
        />

        <div style={{ marginTop: 20, textAlign: 'right' }}>
          <button
            style={{
              background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
              color: 'white',
              padding: '12px 24px',
              borderRadius: 10,
              border: 'none',
              fontSize: 14,
              cursor: 'pointer',
              boxShadow: '0 6px 16px rgba(37,99,235,0.4)',
            }}
          >
            抽出する
          </button>
        </div>
      </div>
    </div>
  );
}
