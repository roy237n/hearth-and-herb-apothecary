import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function AdminInbox() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState('open');
  const [selected, setSelected] = useState<string | null>(null);
  const enquiries = useQuery({
    queryKey: ['enquiries'],
    queryFn: async () => {
      const r = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
      if (r.error) throw r.error;
      return r.data;
    },
    refetchInterval: 10000,
  });
  async function patch(id: string, values: { is_read?: boolean; archived?: boolean }) {
    const r = await supabase.from('enquiries').update(values).eq('id', id);
    if (r.error) { toast.error('Could not update message'); return; }
    void qc.invalidateQueries({ queryKey: ['enquiries'] });
  }
  async function remove() {
    if (!selected || !confirm('Delete this enquiry?')) return;
    const r = await supabase.from('enquiries').delete().eq('id', selected);
    if (r.error) { toast.error('Could not delete message'); return; }
    setSelected(null);
    void qc.invalidateQueries({ queryKey: ['enquiries'] });
  }
  const unread = (enquiries.data ?? []).filter(e => !e.is_read && !e.archived).length;
  const enquiry = enquiries.data?.find(e => e.id === selected);
  return <div>
    <h2 className="font-display text-2xl font-bold">Inbox <span className="text-accent">({unread} unread)</span></h2>
    <div className="my-5 flex flex-wrap items-center gap-3">
      <h3 className="font-semibold">Contact enquiries</h3>
      <Button asChild variant="outline"><a href="https://dashboard.tawk.to/" target="_blank" rel="noopener noreferrer">Open Tawk.to inbox</a></Button>
      <select aria-label="Inbox status" value={filter} onChange={e => setFilter(e.target.value)} className="rounded-md border px-3 py-2"><option value="open">Open</option><option value="unread">Unread</option><option value="archived">Archived</option><option value="all">All</option></select>
    </div>
    {enquiries.isError && <p role="alert">Inbox could not load.</p>}
    <div className="grid gap-6 md:grid-cols-[300px_1fr]">
      <div className={`min-w-0 space-y-2 ${selected ? 'hidden md:block' : ''}`}>
        {(enquiries.data ?? []).filter(e => filter === 'all' || (filter === 'archived' ? e.archived : !e.archived && (filter !== 'unread' || !e.is_read))).map(e => <Button key={e.id} variant="outline" className="h-auto w-full justify-start whitespace-normal py-3 text-left" onClick={() => { setSelected(e.id); void patch(e.id, { is_read: true }); }}><span className="min-w-0"><span className="block break-words">{!e.is_read ? '● ' : ''}{e.subject}</span><span className="text-xs text-muted-foreground">{e.name} · {new Date(e.created_at).toLocaleDateString()}</span></span></Button>)}
      </div>
      <section className="min-w-0">
        {!selected ? <p className="text-muted-foreground">Select an enquiry.</p> : <>
          <Button variant="outline" size="sm" className="mb-4 md:hidden" onClick={() => setSelected(null)}>← Back to list</Button>
          {enquiry && <>
            <h3 className="break-words font-semibold">{enquiry.subject}</h3>
            <p className="mt-2 break-all text-sm">{enquiry.name} · {enquiry.email}</p>
            <p className="text-xs text-muted-foreground">{new Date(enquiry.created_at).toLocaleString()}</p>
            <p className="my-6 whitespace-pre-wrap break-words">{enquiry.message}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Button asChild variant="outline"><a href={`mailto:${enquiry.email}?subject=${encodeURIComponent('Re: ' + enquiry.subject)}`}>Reply by email</a></Button>
              <Button variant="link" onClick={() => patch(enquiry.id, { is_read: !enquiry.is_read })}>Mark {enquiry.is_read ? 'unread' : 'read'}</Button>
              <Button variant="link" onClick={() => patch(enquiry.id, { archived: !enquiry.archived })}>{enquiry.archived ? 'Restore' : 'Archive'}</Button>
              <Button variant="link" className="text-destructive" onClick={remove}>Delete</Button>
            </div>
          </>}
        </>}
      </section>
    </div>
  </div>;
}
