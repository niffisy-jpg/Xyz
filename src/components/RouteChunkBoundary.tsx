import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  failed: boolean;
}

/** Isolates lazy route failures and gives a safe recovery path without touching saved study data. */
export class RouteChunkBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('A view failed to load.', error, info.componentStack);
  }

  render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-slate-900" role="alert">
        <h1 className="text-lg font-bold">เปิดหน้านี้ไม่สำเร็จ</h1>
        <p className="mt-2 text-sm leading-relaxed">อาจเป็นเพราะการเชื่อมต่อขาดหายหรือมีการอัปเดตแอป ลองโหลดหน้าใหม่ได้ ข้อมูลที่บันทึกไว้ในเครื่องจะไม่ถูกลบ</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-[#16324f] px-4 py-2 text-sm font-semibold text-white hover:bg-[#244766]"
        >
          โหลดหน้าใหม่
        </button>
      </section>
    );
  }
}
