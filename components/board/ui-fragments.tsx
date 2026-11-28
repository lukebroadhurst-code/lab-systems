// Cropped pieces of the system as it really looks: a call list, a reply, the handover guide.
// Sample firms and people, marked as examples.

export function CallList() {
  const rows = [
    { name: "Priya Shah", firm: "Harbury Surveying", note: "Called Tue, asked for Thursday", done: true },
    { name: "Tom Ellis", firm: "Avon Fit-Out", note: "Opened both emails", done: false },
    { name: "Gemma Ward", firm: "Kenilworth Lab Services", note: "New project in Coventry", done: false },
    { name: "Rob Pearce", firm: "Stratford Steel", note: "Connected on LinkedIn", done: false },
  ];
  return (
    <div data-ui className="ui-card">
      <div className="ui-bar">
        <span>Today&rsquo;s calls</span>
        <span>4 of 18</span>
      </div>
      <ul>
        {rows.map((r) => (
          <li key={r.name} className={r.done ? "ui-row ui-done" : "ui-row"}>
            <span className="ui-name">{r.name}</span>
            <span className="ui-firm">{r.firm}</span>
            <span className="ui-note">{r.note}</span>
          </li>
        ))}
      </ul>
      <p className="ui-foot">Example list</p>
    </div>
  );
}

export function Reply() {
  return (
    <div data-ui className="ui-card">
      <div className="ui-bar">
        <span>Reply from Avon Fit-Out</span>
        <span>09:42</span>
      </div>
      <div className="ui-mail">
        <p className="ui-from">Tom Ellis</p>
        <p>
          Funny timing, we&rsquo;re pricing two office fit-outs in Warwick next month and
          the surveyor we use is stretched. Can you do a call on Thursday?
        </p>
        <div className="ui-tags">
          <span className="ui-tag ui-tag-yes">Interested</span>
          <span className="ui-tag">Book call</span>
        </div>
      </div>
      <p className="ui-foot">Example reply</p>
    </div>
  );
}

export function Handover() {
  const items = [
    ["Monday", "Load this week's 40 contacts from the saved search"],
    ["Daily", "Work the call list before 11, log every call"],
    ["Friday", "Read the replies report, move warm leads to Proposal"],
    ["Monthly", "Swap the weakest email for a new one"],
  ];
  return (
    <div data-ui className="ui-card">
      <div className="ui-bar">
        <span>Your running guide</span>
        <span>p. 3</span>
      </div>
      <dl className="ui-guide">
        {items.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="ui-foot">Example page</p>
    </div>
  );
}
