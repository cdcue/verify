// What the computer's app and the site share (make_upload.py copies it): the question window, the menus.
// A question in the platform's own window, in place of the browser's confirm() and prompt(): the title asks, the line under it
// says what will happen, the button names the action.
//   await ask("نقل النشاط إلى السلة؟ يمكن استعادته خلال 30 يوماً.", {ok: "حذف النشاط", danger: true})  -> true or false
//   await ask("سبب الإلغاء؟", {input: "", type: "text"})  -> what was typed, or null when the window is closed
ask.words = {ar: ["متابعة", "رجوع"], fr: ["Continuer", "Retour"], en: ["Continue", "Back"]};  // never "إلغاء / Annuler", which here cancels a certificate
function ask(text, {ok, danger, input, type = "text"} = {}) {
  return new Promise(done => {
    const words = ask.words[document.documentElement.lang] || ask.words.ar;
    const make = (tag, className, textContent = "") => Object.assign(document.createElement(tag), {className, textContent});
    const cut = text.search(/[؟?]/) + 1 || text.length, box = make("dialog", "ask"), form = make("form", ""), foot = make("div", "ft");
    const title = make("h2", "", text.slice(0, cut).trim()), more = make("p", "muted", text.slice(cut).trim());
    const go = make("button", "btn" + (danger ? " danger solid" : ""), ok || words[0]), back = make("button", "btn sec", words[1]);
    const field = input === undefined ? null : Object.assign(make("input", ""), {type, value: input, required: true, autocomplete: type === "password" ? "current-password" : "off"});
    let answer = field ? null : false;
    title.id = "ask" + Date.now();
    box.setAttribute("aria-labelledby", title.id);
    field?.setAttribute("aria-labelledby", title.id);
    back.type = "button";
    back.onclick = () => box.close();
    form.onsubmit = e => { e.preventDefault(); e.stopPropagation(); answer = field ? field.value : true; box.close(); };
    box.onclose = () => { box.remove(); done(answer); };
    foot.append(go, back);
    form.append(title, ...(more.textContent ? [more] : []), ...(field ? [field] : []), foot);
    box.append(form);
    document.body.append(box);
    box.showModal();
    (field || (danger ? back : go)).focus();
  });
}

// an open menu closes when something else is tapped, once one of its items is chosen, or with Escape (back to its button)
document.addEventListener("click", e => document.querySelectorAll("details.menu[open]").forEach(m => {
  if (!m.contains(e.target) || e.target.closest(".items button, .items a")) m.open = false;
}));
document.addEventListener("toggle", e => {  // opened near the foot of the screen: the page moves up to show all of it
  if (e.target.matches?.("details.menu[open]")) e.target.querySelector(".items").scrollIntoView({block: "nearest"});
}, true);
document.addEventListener("keydown", e => {
  const m = e.key === "Escape" && !document.querySelector("dialog[open]") && document.querySelector("details.menu[open]");
  if (m) { m.open = false; m.querySelector("summary").focus(); }
});
