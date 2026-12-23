import { sendEnvelope, receiptCode, getReply } from "./delivery.js";

const KINDS = {
  purchase: "购买咨询",
  renew: "续费咨询",
  problem: "问题反馈",
  suggestion: "建议",
  other: "其他",
};

const STYLE_ID = "ps-contact-style";
const DIALOG_ID = "ps-contact-dialog";

const STYLE_TEXT = `
#ps-contact-dialog {
  box-sizing: border-box;
  width: min(520px, calc(100vw - 24px));
  max-width: calc(100vw - 24px);
  max-height: min(90vh, 760px);
  margin: auto;
  padding: 0;
  border: 1px solid #2a545a;
  border-radius: 16px;
  background: #0e1e2e;
  color: #eef6ff;
  color-scheme: dark;
  box-shadow: 0 24px 60px #0008;
  overflow: auto;
  font: 15px/1.6 system-ui, "Microsoft YaHei", sans-serif;
}
#ps-contact-dialog::backdrop {
  background: #041018cc;
}
#ps-contact-dialog *,
#ps-contact-dialog *::before,
#ps-contact-dialog *::after {
  box-sizing: border-box;
}
#ps-contact-dialog .ps-contact-form { display:flex;flex-direction:column; min-height:0; }
#ps-contact-dialog [hidden] {display:none !important}
#ps-contact-dialog .ps-contact-panel {
  display: flex;
  flex-direction: column;
  max-height: min(90vh, 760px);
}
#ps-contact-dialog .ps-contact-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px 12px;
  border-bottom: 1px solid #223548;
}
#ps-contact-dialog .ps-contact-kicker {
  margin: 0 0 4px;
  color: #56dcd3;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 1.2px;
}
#ps-contact-dialog .ps-contact-title {
  margin: 0;
  font-size: 22px;
  line-height: 1.35;
  font-weight: 650;
}
#ps-contact-dialog .ps-contact-close {
  flex: 0 0 auto;
  width: 36px;
  height: 36px;
  border: 1px solid #345068;
  border-radius: 9px;
  background: #102433;
  color: #d7e8f6;
  font: inherit;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}
#ps-contact-dialog .ps-contact-body {
  overflow: auto;
  padding: 16px 20px 8px;
  -webkit-overflow-scrolling: touch;
}
#ps-contact-dialog .ps-contact-lead,
#ps-contact-dialog .ps-contact-hint,
#ps-contact-dialog .ps-contact-note {
  margin: 0 0 12px;
  color: #b0c4d6;
}
#ps-contact-dialog .ps-contact-warn {
  margin: 0 0 14px;
  color: #e2c899;
  font-size: 13px;
}
#ps-contact-dialog .ps-contact-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0 0 12px;
}
#ps-contact-dialog .ps-contact-label {
  color: #e0edf6;
  font-weight: 550;
}
#ps-contact-dialog .ps-contact-optional {
  color: #9eafc0;
  font-weight: 400;
  font-size: 13px;
}
#ps-contact-dialog input,
#ps-contact-dialog select,
#ps-contact-dialog textarea {
  width: 100%;
  margin: 0;
  padding: 10px 12px;
  border: 1px solid #345068;
  border-radius: 9px;
  background: #0a1826;
  color: #eef6ff;
  font: inherit;
}
#ps-contact-dialog textarea {
  min-height: 120px;
  resize: vertical;
}
#ps-contact-dialog .ps-contact-count {
  align-self: flex-end;
  color: #9eafc0;
  font-size: 12px;
}
#ps-contact-dialog .ps-contact-check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0 0 12px;
  color: #c5d7e6;
  font-size: 14px;
}
#ps-contact-dialog .ps-contact-check input {
  width: 18px;
  height: 18px;
  margin: 3px 0 0;
  flex: 0 0 auto;
  accent-color: #56e1d1;
}
#ps-contact-dialog .ps-contact-device {
  padding: 10px 12px;
  border: 1px solid #2a4055;
  border-radius: 10px;
  background: #102433;
}
#ps-contact-dialog .ps-contact-device code {
  display: block;
  margin-top: 6px;
  color: #8ff7e4;
  word-break: break-all;
  font-size: 13px;
}
#ps-contact-dialog .ps-contact-status {
  min-height: 1.5em;
  margin: 0 0 8px;
  color: #cadcec;
  font-size: 14px;
}
#ps-contact-dialog .ps-contact-status[data-tone="ok"] {
  color: #8ff7e4;
}
#ps-contact-dialog .ps-contact-status[data-tone="err"] {
  color: #f0b4a8;
}
#ps-contact-dialog .ps-contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 12px 20px 18px;
  border-top: 1px solid #223548;
}
#ps-contact-dialog .ps-contact-submit,
#ps-contact-dialog .ps-contact-copy,
#ps-contact-dialog .ps-contact-cancel {
  min-height: 42px;
  padding: 8px 16px;
  border-radius: 9px;
  font: inherit;
  font-weight: 650;
  cursor: pointer;
}
#ps-contact-dialog .ps-contact-submit {
  flex: 1 1 140px;
  border: 0;
  background: #56e1d1;
  color: #082328;
}
#ps-contact-dialog .ps-contact-submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
#ps-contact-dialog .ps-contact-copy,
#ps-contact-dialog .ps-contact-cancel {
  border: 1px solid #2a5278;
  background: #17395e;
  color: #bcdcff;
}
#ps-contact-dialog .ps-contact-copy[hidden] {
  display: none;
}
#ps-contact-dialog :focus-visible {
  outline: 3px solid #83ffe4;
  outline-offset: 2px;
}
@media (max-width: 480px) {
  #ps-contact-dialog {
    width: calc(100vw - 16px);
    max-width: calc(100vw - 16px);
    max-height: calc(100vh - 16px);
    border-radius: 12px;
  }
  #ps-contact-dialog .ps-contact-form { display:flex;flex-direction:column; min-height:0; }
#ps-contact-dialog [hidden] {display:none !important}
#ps-contact-dialog .ps-contact-panel {
    max-height: calc(100vh - 16px);
  }
  #ps-contact-dialog .ps-contact-head,
  #ps-contact-dialog .ps-contact-body,
  #ps-contact-dialog .ps-contact-actions {
    padding-left: 14px;
    padding-right: 14px;
  }
  #ps-contact-dialog .ps-contact-title {
    font-size: 20px;
  }
}
`;

let lastFocus = null;
let submitting = false;

function normalizeKind(kind) {
  return Object.prototype.hasOwnProperty.call(KINDS, kind)
    ? kind
    : "suggestion";
}

function normalizeDevice(device) {
  return device == null ? "" : String(device);
}

function ensureStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = STYLE_TEXT;
  document.head.appendChild(style);
}

function canAttachDevice(kind, device) {
  return (kind === "purchase" || kind === "renew") && device !== "";
}

function fieldValue(form, name) {
  const el = form.elements.namedItem(name);
  return el && "value" in el ? String(el.value) : "";
}

function setStatus(dialog, text, tone) {
  const status = dialog.querySelector(".ps-contact-status");
  status.textContent = text;
  if (tone) status.dataset.tone = tone;
  else delete status.dataset.tone;
}

function snapshotText(form, device) {
  const kind = fieldValue(form, "kind");
  const attach = form.elements.namedItem("attachDevice");
  const lines = [
    "类型：" + (KINDS[kind] || kind),
    "联系方式：" + fieldValue(form, "contact").trim(),
    "介绍人：" + fieldValue(form, "referrer").trim(),
    "留言：" + fieldValue(form, "message").trim(),
  ];
  if (attach && attach.checked && canAttachDevice(kind, device)) {
    lines.push("设备码：" + device);
  }
  return lines.join("\n");
}

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  area.remove();
}

function syncDeviceBlock(dialog) {
  const form = dialog.querySelector("form");
  const kind = fieldValue(form, "kind");
  const device = dialog.dataset.device || "";
  const block = dialog.querySelector(".ps-contact-device");
  const attach = form.elements.namedItem("attachDevice");
  const show = canAttachDevice(kind, device);
  block.hidden = !show;
  if (!show && attach) attach.checked = false;
  dialog.querySelector(".ps-contact-device-code").textContent = show
    ? device
    : "";
}

function updateCount(form) {
  const message = fieldValue(form, "message");
  form.querySelector(".ps-contact-count").textContent =
    message.length + " / 1000";
}

function validate(form, dialog) {
  const kind = fieldValue(form, "kind");
  const message = fieldValue(form, "message").trim();
  const contact = fieldValue(form, "contact").trim();
  const referrer = fieldValue(form, "referrer").trim();
  const consent = form.elements.namedItem("consent");
  if (!KINDS[kind]) return "请选择有效的反馈类型。";
  if (message.length < 1 || message.length > 1000)
    return "留言须为 1 至 1000 字。";
  if (!contact) return "请填写微信、电话或邮箱。";
  if (contact.length > 100) return "联系方式不超过 100 字。";
  if (referrer.length > 50) return "介绍人不超过 50 字。";
  if (!consent || !consent.checked) {
    return "请勾选同意加密后经 Cloudflare 或 localhost.run 提交到发行方私有 GitHub。";
  }
  dialog.dataset.kind = kind;
  return "";
}

function buildDialog() {
  const dialog = document.createElement("dialog");
  dialog.id = DIALOG_ID;
  dialog.setAttribute("aria-labelledby", "ps-contact-title");
  dialog.setAttribute("aria-describedby", "ps-contact-lead");
  dialog.innerHTML = `
    <div class="ps-contact-panel">
      <div class="ps-contact-head">
        <div>
          <p class="ps-contact-kicker">联系与反馈</p>
          <h2 class="ps-contact-title" id="ps-contact-title">联系与反馈</h2>
        </div>
        <button type="button" class="ps-contact-close" aria-label="关闭">×</button>
      </div>
      <form class="ps-contact-form" novalidate>
        <div class="ps-contact-body">
          <p class="ps-contact-lead" id="ps-contact-lead">通常 24 小时内回复。请勿填写患者信息、影像或授权码。</p>
          <details class="ps-contact-field"><summary style="cursor:pointer;color:#64ded2">查看回复</summary>
            <label class="ps-contact-field">回复查询码<input name="ticket" autocomplete="off" placeholder="粘贴提交成功后保存的查询码" /></label>
            <button type="button" class="ps-contact-copy check-answer">查询回复</button>
            <p class="answer" style="white-space:pre-wrap;overflow-wrap:anywhere" role="status"></p>
          </details>
          <p class="ps-contact-warn">本软件仅限个人研究，未经临床验证，不可用于诊断或手术规划。</p>
          <label class="ps-contact-field">
            <span class="ps-contact-label">类型</span>
            <select name="kind" required>
              <option value="purchase">购买咨询</option>
              <option value="renew">续费咨询</option>
              <option value="problem">问题反馈</option>
              <option value="suggestion">建议</option>
              <option value="other">其他</option>
            </select>
          </label>
          <label class="ps-contact-field">
            <span class="ps-contact-label">联系方式（微信 / 电话 / 邮箱）</span>
            <input name="contact" type="text" maxlength="100" autocomplete="off" required />
          </label>
          <label class="ps-contact-field">
            <span class="ps-contact-label">介绍人 <span class="ps-contact-optional">选填，不超过 50 字</span></span>
            <input name="referrer" type="text" maxlength="50" autocomplete="off" />
          </label>
          <label class="ps-contact-field">
            <span class="ps-contact-label">留言</span>
            <textarea name="message" maxlength="1000" required></textarea>
            <span class="ps-contact-count">0 / 1000</span>
          </label>
          <div class="ps-contact-device" hidden>
            <label class="ps-contact-check">
              <input name="attachDevice" type="checkbox" />
              <span>附带本机设备码（默认不附带）</span>
            </label>
            <code class="ps-contact-device-code"></code>
          </div>
          <label class="ps-contact-check">
            <input name="consent" type="checkbox" required />
            <span>我同意将上述内容加密后经 Cloudflare 或 localhost.run 提交到发行方私有 GitHub，仅用于回复本次联系。</span>
          </label>
          <p class="ps-contact-note">提交后请保存回复查询码，以便下次查看回复。</p>
          <p class="ps-contact-status" role="status" aria-live="polite"></p>
        </div>
        <div class="ps-contact-actions">
          <button type="button" class="ps-contact-copy save-ticket" hidden>复制回复查询码</button>
          <button type="submit" class="ps-contact-submit">提交</button>
          <button type="button" class="ps-contact-copy failure-copy" hidden>复制内容</button>
          <button type="button" class="ps-contact-cancel">取消</button>
        </div>
      </form>
    </div>
  `;

  const form = dialog.querySelector("form");
  const ticket = form.elements.namedItem("ticket");
  const output = dialog.querySelector(".answer");
  dialog.querySelector(".check-answer").onclick = async (e) => {
    e.target.disabled = true;
    output.textContent = "正在查询…";
    try {
      output.textContent = await getReply(ticket.value.trim());
    } catch {
      output.textContent = "未能查询，请确认查询码和网络连接。";
    } finally {
      e.target.disabled = false;
    }
  };
  dialog.querySelector(".save-ticket").onclick = async (e) => {
    await copyText(receiptCode());
    e.target.textContent = "已复制";
  };
  const close = () => {
    if (submitting) return;
    dialog.close();
  };

  dialog.querySelector(".ps-contact-close").addEventListener("click", close);
  dialog.querySelector(".ps-contact-cancel").addEventListener("click", close);
  dialog.addEventListener("cancel", (event) => {
    if (submitting) event.preventDefault();
  });
  dialog.addEventListener("close", () => {
    submitting = false;
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  });

  form.elements.namedItem("kind").addEventListener("change", () => {
    const kind = fieldValue(form, "kind");
    dialog.querySelector(".ps-contact-title").textContent =
      KINDS[kind] || "联系与反馈";
    syncDeviceBlock(dialog);
  });
  form.elements
    .namedItem("message")
    .addEventListener("input", () => updateCount(form));

  dialog.querySelector(".failure-copy").addEventListener("click", async () => {
    try {
      await copyText(snapshotText(form, dialog.dataset.device || ""));
      setStatus(dialog, "已复制当前填写内容。", "ok");
    } catch {
      setStatus(dialog, "复制失败，请手动选择文本复制。", "err");
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitting) return;
    const error = validate(form, dialog);
    if (error) {
      setStatus(dialog, error, "err");
      return;
    }
    const kind = fieldValue(form, "kind");
    const message = fieldValue(form, "message").trim();
    const contact = fieldValue(form, "contact").trim();
    const referrer = fieldValue(form, "referrer").trim();
    const device = dialog.dataset.device || "";
    const attach = form.elements.namedItem("attachDevice");
    const payload = {
      kind,
      message,
      contact,
      referrer: referrer || "",
      device:
        attach && attach.checked && canAttachDevice(kind, device) ? device : "",
    };
    const submitBtn = dialog.querySelector(".ps-contact-submit");
    const copyBtn = dialog.querySelector(".failure-copy");
    submitting = true;
    submitBtn.disabled = true;
    setStatus(dialog, "正在提交…");
    try {
      const id = await sendEnvelope(payload);
      if (!Number.isInteger(id) || id <= 0) throw new Error("invalid id");
      form.reset();
      form.elements.namedItem("kind").value = kind;
      updateCount(form);
      syncDeviceBlock(dialog);
      copyBtn.hidden = true;
      ticket.value = receiptCode();
      dialog.querySelector(".save-ticket").hidden = false;
      dialog.querySelector(".ps-contact-body").scrollTop = 10000;
      setStatus(dialog, "已提交，编号 " + id + "。通常 24 小时内回复。", "ok");
    } catch {
      copyBtn.hidden = false;
      setStatus(dialog, "提交失败，已保留填写内容。可重试或复制。", "err");
    } finally {
      dialog
        .querySelector(".ps-contact-status")
        .scrollIntoView({ block: "nearest" });
      submitting = false;
      submitBtn.disabled = false;
    }
  });

  document.body.appendChild(dialog);
  return dialog;
}

function ensureDialog() {
  return document.getElementById(DIALOG_ID) || buildDialog();
}

export function openContact(kind = "suggestion", device = "") {
  ensureStyle();
  const dialog = ensureDialog();
  const form = dialog.querySelector("form");
  const nextKind = normalizeKind(kind);
  const nextDevice = normalizeDevice(device);
  lastFocus = document.activeElement;
  dialog.dataset.kind = nextKind;
  dialog.dataset.device = nextDevice;
  if (!dialog.open) {
    form.reset();
    form.elements.namedItem("consent").checked = false;
    form.elements.namedItem("attachDevice").checked = false;
    dialog.querySelector(".failure-copy").hidden = true;
    setStatus(dialog, "");
  }
  dialog.querySelector(".save-ticket").hidden = !receiptCode();
  dialog.querySelector(".save-ticket").textContent = "复制回复查询码";
  dialog.querySelector(".answer").textContent = "";
  dialog.querySelector("details").open = false;
  form.elements.namedItem("ticket").value = receiptCode();
  form.elements.namedItem("kind").value = nextKind;
  dialog.querySelector(".ps-contact-title").textContent = KINDS[nextKind];
  updateCount(form);
  syncDeviceBlock(dialog);
  if (!dialog.open) dialog.showModal();
  const first = form.elements.namedItem("contact");
  if (first && typeof first.focus === "function") first.focus();
}
