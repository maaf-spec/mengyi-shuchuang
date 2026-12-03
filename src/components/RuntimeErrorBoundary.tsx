import React from 'react';

interface RuntimeErrorBoundaryState {
  error: Error | null;
}

export class RuntimeErrorBoundary extends React.Component<React.PropsWithChildren, RuntimeErrorBoundaryState> {
  state: RuntimeErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): RuntimeErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('[舒衣数创] 界面运行异常', error, info.componentStack);
  }

  render(): React.ReactNode {
    if (!this.state.error) {
      return this.props.children;
    }

    return (
      <main className="runtime-error-page" role="alert">
        <section className="runtime-error-card">
          <div className="runtime-error-mark">!</div>
          <p className="runtime-error-eyebrow">界面保护已启动</p>
          <h1>程序遇到异常，但素材和项目数据仍保存在本机</h1>
          <p>请重新加载界面继续工作。如果仍然出现，请记录刚才进行的操作，便于进一步定位。</p>
          <div className="runtime-error-actions">
            <button className="btn primary" type="button" onClick={() => window.location.reload()}>
              重新加载界面
            </button>
          </div>
          <details>
            <summary>查看异常信息</summary>
            <pre>{this.state.error.message || String(this.state.error)}</pre>
          </details>
        </section>
      </main>
    );
  }
}
