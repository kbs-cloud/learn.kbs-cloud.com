import { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, ChevronDown, LogOut, Plus, Power, UserCheck } from 'lucide-react';
import {
  fetchSSOAccounts,
  loginWithKBS,
  logout,
  notice,
  report,
  signOutAllAccounts,
  type SSOAccount,
} from '../profiles/account';

export function AccountMenu({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const [accounts, setAccounts] = useState<SSOAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const currentEmail = email.trim().toLowerCase();

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    fetchSSOAccounts()
      .then(res => {
        if (!cancelled) setAccounts(res.accounts);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const otherSignedInAccounts = accounts.filter(
    account => account.email.toLowerCase() !== currentEmail && account.signedIn,
  );

  async function handleLocalSignOut() {
    if (busy) return;
    setBusy(true);
    setOpen(false);
    try {
      notice('');
      await logout();
    } catch (err) {
      report(err);
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOutAll() {
    if (busy) return;
    setBusy(true);
    setOpen(false);
    try {
      notice('');
      await logout();
      signOutAllAccounts();
    } catch (err) {
      report(err);
      setBusy(false);
    }
  }

  const itemClass =
    '!flex !w-full !items-center !justify-start !gap-2 !rounded-lg !border-0 !bg-transparent !px-3 !py-2 !text-left !text-sm !font-medium !text-slate-700 hover:!bg-amber-50 hover:!text-slate-900';

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        disabled={busy}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen(prev => !prev)}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-800 hover:bg-amber-50 disabled:opacity-50"
      >
        <span>Account</span>
        <ChevronDown size={15} aria-hidden="true" className={open ? 'rotate-180 transition-transform' : 'transition-transform'} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="KBS Cloud account menu"
          className="absolute right-0 top-full z-50 mt-2 w-72 rounded-xl border border-amber-200 bg-white p-1.5 shadow-lg"
        >
          <div className="border-b border-slate-100 px-3 py-2">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Signed in as</div>
            <div className="truncate text-sm font-bold text-slate-900">{email}</div>
          </div>

          {loading && (
            <div className="px-3 py-2 text-xs text-slate-500">Checking other accounts…</div>
          )}

          {otherSignedInAccounts.length > 0 && (
            <div className="border-b border-slate-100 py-1">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Switch to signed-in account
              </div>
              {otherSignedInAccounts.map(account => {
                const label = account.displayName || account.email.split('@')[0];
                return (
                  <button
                    key={account.email}
                    type="button"
                    role="menuitem"
                    className={itemClass}
                    onClick={() => {
                      setOpen(false);
                      loginWithKBS({ loginHint: account.email, currentEmail });
                    }}
                  >
                    <UserCheck size={15} aria-hidden="true" className="shrink-0 text-teal-700" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-slate-900">{label}</span>
                      <span className="block truncate text-xs text-slate-500">{account.email}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="py-1">
            <button
              type="button"
              role="menuitem"
              className={itemClass}
              onClick={() => {
                setOpen(false);
                loginWithKBS({ prompt: 'select_account', currentEmail });
              }}
            >
              <ArrowLeftRight size={15} aria-hidden="true" className="shrink-0 text-slate-600" />
              <span>Switch account...</span>
            </button>
            <button
              type="button"
              role="menuitem"
              className={itemClass}
              onClick={() => {
                setOpen(false);
                loginWithKBS({ prompt: 'login' });
              }}
            >
              <Plus size={15} aria-hidden="true" className="shrink-0 text-slate-600" />
              <span>+ Add another account</span>
            </button>
          </div>

          <div className="border-t border-slate-100 pt-1">
            <button
              type="button"
              role="menuitem"
              disabled={busy}
              className={itemClass}
              onClick={() => void handleLocalSignOut()}
            >
              <LogOut size={15} aria-hidden="true" className="shrink-0 text-slate-600" />
              <span>Sign out</span>
            </button>
            <button
              type="button"
              role="menuitem"
              disabled={busy}
              className="!flex !w-full !items-center !justify-start !gap-2 !rounded-lg !border-0 !bg-transparent !px-3 !py-2 !text-left !text-sm !font-medium !text-rose-700 hover:!bg-rose-50"
              onClick={() => void handleSignOutAll()}
            >
              <Power size={15} aria-hidden="true" className="shrink-0" />
              <span>Sign out of all accounts</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
