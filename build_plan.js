const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, LevelFormat, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageNumber, Header, Footer, TableOfContents
} = require("./node_modules/docx");

// Primary = JD Blue 2 (confirmed paint style #040ABE in the file)
const ORANGE = "040ABE";      // JD - Blue 2 — dominant/primary (var name kept for minimal diff)
const ORANGE_DK = "0307A0";   // pressed / darker primary
const CREAM = "F0F2F3";       // JD - Grey 2 40% — received bubble / soft surface
const INK = "0A0A0A";         // JD - Rich Black — primary text
const MUTE = "4C657E";        // JD - Grey 2 — secondary text
const LINE = "DCE3EA";        // JD - Grey 1 — hairline / dividers
const GREEN = "528D5B";       // JD - Verified Green 2 — online dot / read tick / success

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

function h1(t){return new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun(t)]});}
function h2(t){return new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun(t)]});}
function h3(t){return new Paragraph({heading:HeadingLevel.HEADING_3,children:[new TextRun(t)]});}
function p(runs){return new Paragraph({spacing:{after:120},children:Array.isArray(runs)?runs:[new TextRun(runs)]});}
function tr(s){return new TextRun(s);}
function b(s){return new TextRun({text:s,bold:true});}
function bullet(s,lvl=0){return new Paragraph({numbering:{reference:"b",level:lvl},spacing:{after:40},children:Array.isArray(s)?s:[new TextRun(s)]});}
function num(s){return new Paragraph({numbering:{reference:"n",level:0},spacing:{after:40},children:Array.isArray(s)?s:[new TextRun(s)]});}

function cell(text, {w, fill, bold=false, color, align}={}) {
  return new TableCell({
    borders,
    width: { size: w, type: WidthType.DXA },
    shading: fill ? { fill, type: ShadingType.CLEAR } : undefined,
    margins: { top: 60, bottom: 60, left: 110, right: 110 },
    children: [new Paragraph({
      alignment: align,
      children: [new TextRun({ text: String(text), bold, color: color||INK, size: 19 })]
    })]
  });
}
function headerRow(cells, widths) {
  return new TableRow({ tableHeader:true, children: cells.map((c,i)=>cell(c,{w:widths[i],fill:ORANGE,bold:true,color:"FFFFFF"})) });
}
function row(cells, widths) {
  return new TableRow({ children: cells.map((c,i)=>cell(c,{w:widths[i]})) });
}

const children = [];

children.push(new Paragraph({ spacing:{after:40}, children:[new TextRun({text:"Job Done — Chatroom Design Plan",bold:true,size:48,color:ORANGE})]}));
children.push(new Paragraph({ spacing:{after:40}, children:[new TextRun({text:"In-app messaging for Consumers & Providers",size:26,color:MUTE})]}));
children.push(new Paragraph({ spacing:{after:240}, children:[new TextRun({text:"Design plan for approval · v1 · 17 June 2026",italics:true,size:20,color:MUTE})]}));

children.push(new TableOfContents("Contents",{hyperlink:true,headingStyleRange:"1-2"}));
children.push(new Paragraph({pageBreakBefore:true,children:[]}));

children.push(h1("1. Overview & Goal"));
children.push(p([b("What we're building. "),tr("A native-feel in-app messaging experience for the Job Done app, letting Consumers and Providers communicate around a specific job. The chatroom lives off the existing Account / Provider Profile pages via a new “Messages” entry point.")]));
children.push(p([b("Source of truth. "),tr("Layout follows the uploaded Draw.io wireframe (Flow 1 — Resume a Chat; Flow 2 — Initiate a Chat). Visual style inherits the existing “Job Done” Figma design system. Dominant color is the JD Blue 2 paint style (#040ABE); typography is Montserrat (the file's published type styles). Frames are 430px wide, matching the existing app screens.")]));
children.push(p([b("Deliverable sequence. "),tr("This document is for your review. On approval, the screens are built directly into the existing Figma file using its components and tokens.")]));
children.push(h3("Scope (confirmed)"));
children.push(bullet("Conversations list (“Messages”) — Active Chats + Completed Jobs sections."));
children.push(bullet("1:1 Chat Conversation screen — message thread with job-context banner."));
children.push(bullet("Empty & loading states, and message status states (sent / delivered / read, typing)."));
children.push(bullet("Attachments & job context — image/file attach, camera, job banner, native call hook."));
children.push(h3("Confirmed decisions"));
children.push(bullet("Dominant color: JD Blue 2 (#040ABE). Font: SF Pro Text. Theme: light only for v1."));
children.push(bullet("Roles: Consumer & Provider share one layout; differences are copy/labeling only (status lines, customer vs provider wording, starter prompts)."));
children.push(bullet("Entry point: a NEW Chat icon added to the bottom tab bar (with unread badge) — this is the primary entry. (Replaces the earlier Account-page Messages CTA.) The Provider-Profile Message CTA remains for Flow 2 (initiate a chat)."));
children.push(h3("Out of scope for v1"));
children.push(bullet("Group chats, voice notes, in-app VoIP (calls open the native dialer)."));
children.push(bullet("Message search, reactions, message editing/recall, push-notification design."));

children.push(h1("2. Screen Inventory"));
children.push(p("Seven frames across the two flows, plus shared states. Each frame is a 390 × 844 mobile artboard (iPhone-class), matching the existing Job Done frames."));
{
  const w=[1100,3100,2300,2860];
  children.push(new Table({width:{size:9360,type:WidthType.DXA},columnWidths:w,rows:[
    headerRow(["ID","Screen","Flow","Purpose"],w),
    row(["S0","Bottom tab bar — new Chat tab","Both","Primary entry point. Add a Chat icon (with unread badge) to the existing bottom tab bar."],w),
    row(["S1","Messages (Conversations List)","Flow 1","All chatrooms, grouped Active Chats / Completed Jobs."],w),
    row(["S2","Chat Conversation (active)","Flow 1","1:1 thread with job-context banner, bubbles, input bar."],w),
    row(["S3","New Chat (Empty State)","Flow 2","First-time room; provider card + starter prompts."],w),
    row(["S4","Conversations List — Empty","States","No conversations yet."],w),
    row(["S5","Loading / Skeleton","States","List & thread loading placeholders."],w),
    row(["S6","Attachment states","States","Image in bubble, attachment sheet, sending/failed."],w),
  ]}));
}

children.push(h1("3. Navigation & Flows"));
children.push(p([b("Entry point. "),tr("A new Chat tab is added to the bottom tab bar at the far-right position — label “Chat” with a simple generic chat-bubble icon — alongside the existing search / star / profile items. It carries an unread-count badge. Tapping it opens the Conversations List (S1). This replaces the Account-page Messages CTA as the primary way in. The Provider-Profile Message CTA stays for initiating a new chat (Flow 2).")]));
children.push(h2("Flow 1 — Resume a Chat (Consumer & Provider)"));
children.push(num("From anywhere in the app, user taps the Chat tab in the bottom tab bar (shows an unread-count badge)."));
children.push(num("Chat tab → Conversations List (S1)."));
children.push(num("Tap a conversation → Chat Conversation (S2)."));
children.push(num("In the room: send messages, tap phone icon (native dialer), camera, or paperclip to attach."));
children.push(h2("Flow 2 — Initiate a Chat (Consumer → Provider)"));
children.push(num("From a Provider Profile, user taps the Message CTA."));
children.push(num("Routed into a New Chat empty state (S3) with the provider's card and starter prompts."));
children.push(num("User types / taps a starter → room becomes an active conversation (S2)."));
children.push(p([b("Back behavior. "),tr("Within the Chat tab, the back arrow steps Thread → List. Entering a chat from a Provider Profile (Flow 2) returns Thread → Profile. The Conversations List is the tab root. The thread preserves scroll position on return.")]));
children.push(p([b("Tab bar note. "),tr("Adding a 5th item changes the bar's spacing — see S0 below for the icon, label, badge, and active (JD Blue 2) treatment.")]));

children.push(h1("4. Design Tokens (from existing system)"));
children.push(p("All values below are REAL published styles read directly from the Job Done Figma file (paint styles named “JD - …”, text styles in Montserrat). The chatroom binds to these exact styles — no new ad-hoc tokens."));
children.push(h2("Color (real JD paint styles)"));
{
  const w=[2900,1500,4960];
  children.push(new Table({width:{size:9360,type:WidthType.DXA},columnWidths:w,rows:[
    headerRow(["Paint style","Hex","Usage in chat"],w),
    row(["JD - Blue 2 (primary)","#"+ORANGE,"DOMINANT: contact header, sent bubble, send button, unread badge, active Chat tab, primary buttons."],w),
    row(["JD - Blue 2 @ darker","#"+ORANGE_DK,"Pressed / active states (manual shade of Blue 2)."],w),
    row(["JD - Grey 2 40%","#"+CREAM,"Received bubble, job-context banner tint, input field, skeleton fill."],w),
    row(["JD - Grey 1","#"+LINE,"Bottom-bar pill, dividers, list separators, input border."],w),
    row(["JD - Rich Black","#"+INK,"Message text, names, titles; active (filled) tab icon."],w),
    row(["JD - Grey 2","#"+MUTE,"Timestamps, subtitles, job line, placeholders, inactive tab icons."],w),
    row(["JD - Verified Green 2","#"+GREEN,"Online dot, read tick (✓✓), success."],w),
    row(["JD - Red 2","#CB0000","Failed-message indicator / retry."],w),
    row(["JD - WHITE","#FFFFFF","Screen background, input field, list rows, text on Blue 2."],w),
  ]}));
}
children.push(h2("Typography (Montserrat — real text styles)"));
children.push(p("Font family is Montserrat (the file's published type styles). Chat maps to existing styles rather than inventing new ones:"));
{
  const w=[2700,2200,4460];
  children.push(new Table({width:{size:9360,type:WidthType.DXA},columnWidths:w,rows:[
    headerRow(["Chat usage","Real style","Spec"],w),
    row(["Contact name / screen title","H3 or H2","Montserrat Bold 18–20."],w),
    row(["Conversation name (list)","H5 - pull out bold","Montserrat SemiBold 14."],w),
    row(["Message bubble text","Body / Body - no para spacing","Montserrat Regular 16."],w),
    row(["Job line / preview / status","H6 - Reg","Montserrat Regular 14."],w),
    row(["Timestamps, day dividers, captions","H4 - grey sub headings","Montserrat Regular 12."],w),
    row(["Buttons / starter chips","Button text","Montserrat Medium 15."],w),
    row(["Section label (ACTIVE CHATS)","H4 - grey sub headings","Montserrat Regular 12, uppercase, JD Grey 2."],w),
  ]}));
}
children.push(h2("Spacing, radius & elevation"));
children.push(bullet("Spacing scale: 4 / 8 / 12 / 16 / 24 (reuse existing). Screen side padding 16."));
children.push(bullet("Radius: bubbles 18 (with 4 on the “tail” corner), cards 16, avatars full-round, input pill 24."));
children.push(bullet("Elevation: list rows flat with hairline dividers; input bar gets a soft top shadow (y -1, blur 8, 8% black)."));

children.push(h1("5. Component Library (to create / reuse)"));
children.push(p("Built as Figma components with variants so the team can reuse them. Reused-from-existing items are noted."));
{
  const w=[2500,1500,5360];
  children.push(new Table({width:{size:9360,type:WidthType.DXA},columnWidths:w,rows:[
    headerRow(["Component","Source","Variants / notes"],w),
    row(["Status bar (9:41)","Reuse: “iOS / status-bar-with-notch / SF” (95:4727)","Existing component."],w),
    row(["App header / app bar","Reuse: “Logo area - 56px” (4:581) + extend","Variants: title-only, with-back, chat-contact (avatar+name+status+call)."],w),
    row(["Bottom tab bar","Reuse + extend: “Menu - icons” set (345:31566)","Existing 3-icon grey pill (search·star·person). Extend to 4 icons; re-balance spacing."],w),
    row(["Chat tab item","New (matches Menu - icons style)","Generic chat-bubble icon + “Chat” label + unread badge; far-right. Active = filled JD Rich Black + JD Blue 2 accent; inactive = JD Grey 2."],w),
    row(["Provider-Profile Message CTA","Reuse","Existing CTA kept for Flow 2 → routes to New Chat (S3)."],w),
    row(["Conversation list row","New","Avatar (image / initials), name, job line, preview, time, unread badge, online dot. States: unread, read, completed (muted)."],w),
    row(["Section header","New","Uppercase label for list grouping."],w),
    row(["Message bubble","New","Variants: sent (JD Blue 2, right, white text) / received (soft neutral, left); +tail; +image; +file. Status: sent / delivered / read / failed."],w),
    row(["Day divider","New","Centered “Yesterday / Today / date” with hairlines."],w),
    row(["Job-context banner","New","Wrench icon + job title + address; line 2: quote + schedule. Pinned under header."],w),
    row(["Typing indicator","New","Three-dot animated bubble (received side)."],w),
    row(["Message input bar","New","Paperclip, text field (pill), camera, send (circular). States: empty, typing, sending."],w),
    row(["Attachment sheet","New","Bottom sheet: Camera, Photo Library, File. (Native pickers.)"],w),
    row(["Primary button / send","Reuse: “Buttons solid” set (380:16898)","Use “Button - Blue” variant (JD Blue 2). Other variants: Green/Orange/Purple/Grey/Outline."],w),
    row(["Starter-prompt chip","New (matches Outline button)","Outlined pill for empty-state quick replies."],w),
    row(["Avatar","New","Image or 2-letter initials on tinted circle; +online dot; sizes 40 / 32."],w),
    row(["Unread badge","Reuse/extend","Count pill, brand fill, white text."],w),
    row(["Empty-state block","New","Illustration/icon + headline + subtext."],w),
  ]}));
}

children.push(h1("6. Screen-by-Screen Specification"));

children.push(h2("S0 · Bottom tab bar — new Chat tab (modify existing)"));
children.push(p("Add a new Chat tab to the existing bottom tab bar. The current bar (search / star / profile) gains one item; re-balance spacing so all items are evenly distributed. Do not redesign the existing icons."));
children.push(bullet([b("New tab: "),tr("simple generic chat-bubble icon + “Chat” label, placed at the far-right end of the bar (order: search · star · profile · chat). Tapping opens the Conversations List (S1).")]));
children.push(bullet([b("Badge: "),tr("unread-count badge anchored to the top-right of the Chat icon; hidden when zero unread.")]));
children.push(bullet([b("States: "),tr("active (icon + label in JD Blue 2) / inactive (neutral) / with-badge / no-badge — built as tab-item variants.")]));
children.push(bullet([b("Provider-Profile CTA: "),tr("the existing Message CTA on a Provider Profile is retained for Flow 2 (initiate a chat) and routes to S3.")]));

children.push(h2("S1 · Messages (Conversations List)"));
children.push(bullet([b("Header: "),tr("centered “Messages” title with a compose/edit icon (top-right). As the Chat tab root, no back arrow; the bottom tab bar remains visible.")]));
children.push(bullet([b("Sections: "),tr("“ACTIVE CHATS” then “COMPLETED JOBS” (muted rows).")]));
children.push(bullet([b("Row anatomy: "),tr("avatar (image or initials) with optional online dot · name (semibold) · job line (italic/secondary) · last-message preview (truncated) · right column: timestamp + unread count badge.")]));
children.push(bullet([b("Example data (from wireframe): "),tr("Joshua Thorpe / Leaking Pipe Fix / “Sounds good, see you at 10am!” · 10:32 AM · 2 unread; Jake Kalny / Electrical Repair / “Thanks, job confirmed! ✓” · Yesterday; Rahman Bramantya / Carpentry Work / “Can we reschedule to Friday?” · Mon · 1 unread; ABC Constructions / Renovation Project / “Great work! Left you a review” · 12 May (completed).")]));
children.push(bullet([b("Interactions: "),tr("tap row → S2; unread rows show bold preview + badge; completed rows are de-emphasized.")]));

children.push(h2("S2 · Chat Conversation (active thread)"));
children.push(bullet([b("Header: "),tr("back arrow · avatar · name (“Joshua Thorpe”) · status line (“Online · Leaking Pipe Fix”) · phone icon (native dialer).")]));
children.push(bullet([b("Job-context banner: "),tr("pinned under header on a soft blue-tinted surface — “Leaking Pipe Fix · 123 Main St, Sydney” / “Quoted: $150 · Scheduled: Tue 10:00 AM”.")]));
children.push(bullet([b("Thread: "),tr("day dividers (Yesterday / Today); received bubbles left (soft neutral), sent bubbles right (JD Blue 2, white text); timestamps under bubbles; read ticks on sent.")]));
children.push(bullet([b("Input bar (sticky): "),tr("paperclip · pill text field (“Type a message…”) · camera · circular send.")]));
children.push(bullet([b("Behaviors to represent: "),tr("typing indicator, message status (sent/delivered/read), scroll-to-latest.")]));

children.push(h2("S3 · New Chat (Empty State, Flow 2)"));
children.push(bullet([b("Header: "),tr("back · provider avatar · name (“JKays Fab”) · status (“Plumber · Typically replies quickly”) · phone icon.")]));
children.push(bullet([b("Body: "),tr("centered provider card (avatar, “JKays Fabrication”, “Plumber · ⭐ 4.9 · 47 jobs”), then “Say hi to start the conversation ”.")]));
children.push(bullet([b("Starter prompts: "),tr("outlined chips — “Hi, I need a welder”, “Are you available?”. Tapping inserts text / sends.")]));
children.push(bullet([b("Input bar: "),tr("same component as S2.")]));

children.push(h2("S4 · Conversations List — Empty"));
children.push(bullet("Icon/illustration + “No messages yet” + “Your conversations with providers and customers will appear here.” Optional CTA to browse providers."));

children.push(h2("S5 · Loading / Skeleton"));
children.push(bullet("List: 4–6 shimmer rows (avatar circle + two lines). Thread: shimmer bubbles alternating sides. Reuses neutral skeleton fill on cream/white."));

children.push(h2("S6 · Attachment & message states"));
children.push(bullet([b("Attachment sheet: "),tr("bottom sheet with Camera / Photo Library / File.")]));
children.push(bullet([b("Image message: "),tr("image inside a bubble with rounded corners + timestamp/status overlay.")]));
children.push(bullet([b("File message: "),tr("file icon + name + size chip in bubble.")]));
children.push(bullet([b("Status set: "),tr("sending (clock), sent, delivered, read (green double tick), failed (red ! + Retry).")]));

children.push(h1("7. Interactions & Behaviors"));
children.push(bullet([b("Phone call: "),tr("opens the native dialer (tel:) — not in-app VoIP, per wireframe.")]));
children.push(bullet([b("Camera / attach: "),tr("triggers native camera / photo / file pickers via the attachment sheet.")]));
children.push(bullet([b("Send: "),tr("optimistic insert of the bubble with a sending status, then resolves to sent/delivered/read.")]));
children.push(bullet([b("Unread: "),tr("badges on the CTA and list rows clear when the room is opened.")]));
children.push(bullet([b("Completed jobs: "),tr("remain readable but visually muted; still tappable for history.")]));

children.push(h1("8. Accessibility & QA Notes"));
children.push(bullet("Contrast: white text on JD Blue 2 (#040ABE) passes WCAG AA comfortably (high contrast); ink text on the soft neutral also targets AA. Avoid blue text on tinted surfaces."));
children.push(bullet("Tap targets ≥ 44×44 for icons (call, send, attach, back)."));
children.push(bullet("Don't rely on color alone for message status — pair ticks with the color change."));
children.push(bullet("Truncation: list previews single-line ellipsis; thread bubbles wrap with max width ~78% of screen."));
children.push(bullet("Dynamic type: bubbles and rows grow vertically; avoid fixed-height text containers."));

children.push(h1("9. Figma Build Plan (after approval)"));
children.push(num("Confirm/extract published tokens (color, type, spacing) and existing components from the file by selecting reference layers."));
children.push(num("Create a “Chat” page (or section) in the existing file; set up the 390×844 frame template."));
children.push(num("Build base components first: avatar, bubble, list row, input bar, header variants, banner, badges, chips."));
children.push(num("Assemble screens S0–S3 from components; then state screens S4–S6."));
children.push(num("Wire a simple prototype: Chat tab → List → Thread, and Provider Profile → New Chat → Thread."));
children.push(num("Self-review pass: token compliance, contrast, alignment to wireframe; screenshot each frame for verification."));

children.push(h1("10. Build Status (Figma) — resume point"));
children.push(p([b("Status as of 17 Jun 2026: "),tr("Design-system discovery is COMPLETE; the Figma build is PAUSED at the Starter-plan write-call limit. No nodes were created — the file is untouched (the page-creation script errored atomically).")]));
children.push(h3("Confirmed from the live file (corrections to earlier drafts)"));
children.push(bullet("Font is MONTSERRAT (not SF Pro Text). Real text styles: Body, Body Bold, H1–H7, Button text (Medium 15), etc."));
children.push(bullet("JD - Blue 2 = #040ABE is a real published paint style. Full “JD - …” palette mapped (whites, greys, greens, red)."));
children.push(bullet("Bottom bar = “Menu - icons” component set (345:31566): grey #DCE3EA pill, 3 icons (search·star·person), active = filled black. The “With Text” variant adds labels."));
children.push(bullet("Reusable components found: status bar (95:4727), header “Logo area - 56px” (4:581), “Buttons solid” set (380:16898, incl. Button - Blue). Standard frame width = 430px."));
children.push(h3("Next steps when the limit resets"));
children.push(num("Create page “💬 Chat (Job Done)” and import the JD paint + Montserrat text styles by key."));
children.push(num("Build the 4-item bottom tab bar (add far-right Chat tab) — S0."));
children.push(num("Build S1 → S2 → S3, then state screens S4–S6, validating each with a screenshot."));
children.push(p([b("Interim deliverable: "),tr("an HTML preview of all screens (Montserrat, JD Blue 2, real tokens) has been produced so the design can be reviewed while the Figma build is paused.")]));

children.push(h1("11. Resolved Decisions & Remaining Questions"));
children.push(h3("Resolved"));
children.push(bullet("Dominant color = JD Blue 2 (#040ABE). Font = SF Pro Text. Theme = light only."));
children.push(bullet("Consumer/Provider = shared layout, copy/labeling differences only."));
children.push(bullet("Entry = a NEW “Chat” tab at the far-right of the bottom tab bar (generic chat-bubble icon, unread badge). Provider-Profile CTA retained for Flow 2."));
children.push(h3("Still open"));
children.push(num("Exact role copy: confirm the wording variants (e.g. provider-side vs consumer-side status lines and starter prompts)."));
children.push(num("Any compliance text needed in-chat (e.g., “keep payments on platform”)?"));

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22, color: INK } } },
    paragraphStyles: [
      { id:"Title", name:"Title", basedOn:"Normal", next:"Normal",
        run:{size:48,bold:true,color:ORANGE,font:"Arial"}, paragraph:{spacing:{after:120}} },
      { id:"Heading1", name:"Heading 1", basedOn:"Normal", next:"Normal", quickFormat:true,
        run:{size:30,bold:true,color:ORANGE,font:"Arial"}, paragraph:{spacing:{before:280,after:140},outlineLevel:0} },
      { id:"Heading2", name:"Heading 2", basedOn:"Normal", next:"Normal", quickFormat:true,
        run:{size:25,bold:true,color:ORANGE_DK,font:"Arial"}, paragraph:{spacing:{before:200,after:100},outlineLevel:1} },
      { id:"Heading3", name:"Heading 3", basedOn:"Normal", next:"Normal", quickFormat:true,
        run:{size:22,bold:true,color:INK,font:"Arial"}, paragraph:{spacing:{before:140,after:60},outlineLevel:2} },
    ]
  },
  numbering: { config: [
    { reference:"b", levels:[
      {level:0,format:LevelFormat.BULLET,text:"•",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:560,hanging:280}}}},
      {level:1,format:LevelFormat.BULLET,text:"–",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:1040,hanging:280}}}},
    ]},
    { reference:"n", levels:[
      {level:0,format:LevelFormat.DECIMAL,text:"%1.",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:560,hanging:280}}}},
    ]},
  ]},
  sections: [{
    properties: { page: { size:{width:12240,height:15840}, margin:{top:1440,right:1440,bottom:1440,left:1440} } },
    headers: { default: new Header({children:[new Paragraph({alignment:AlignmentType.RIGHT,children:[new TextRun({text:"Job Done — Chatroom Design Plan",color:MUTE,size:16})]})]}) },
    footers: { default: new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:"Page ",color:MUTE,size:16}),new TextRun({children:[PageNumber.CURRENT],color:MUTE,size:16})]})]}) },
    children
  }]
});

Packer.toBuffer(doc).then(buf=>{fs.writeFileSync("Job-Done-Chatroom-Design-Plan.docx",buf);console.log("written",buf.length);});
