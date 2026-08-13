// イベントの発生元が、マスク入力であるか否かを判定します。
// class ではなく data-mask-ascii-only 属性で判定することで、スタイリング用の
// class とは役割を分離し、この属性がついた対象のみASCII英数字以外を無効化します。
const isTargetMaskInput = (target: EventTarget | null): target is HTMLInputElement => {
  return target instanceof HTMLInputElement && target.hasAttribute('data-mask-ascii-only');
}

// 貼り付けられた文字列に非ASCII文字が含まれるかどうかの判定に使用します。
const nonAsciiRegex = /[^\x00-\x7F]/;

// IME による入力開始のイベントを捕捉し、対象がマスク入力の場合は処理をキャンセルします。
// キャプチャフェーズでイベントを捕捉し stopPropagation することで、マスク入力
// コンポーネント（IgxMaskDirective）自身の compositionstart ハンドラーには
// そもそもイベントが到達しなくなります。
document.body.addEventListener('compositionstart', (event) => {
  if (!isTargetMaskInput(event.target)) return;

  event.stopPropagation();

  // ただしそれだけだと、IME 入力中の候補表示まではキャンセルされないため、
  // disabled を一時的に true にして読み取り専用にすることで、候補表示もキャンセルします。
  const inputElement = event.target;
  const selectionStart = inputElement.selectionStart;
  const selectionEnd = inputElement.selectionEnd;
  inputElement.disabled = true;

  // setTimeout を使用して、IME の候補表示のキャンセルを完了した後に disabled を false に戻します。
  setTimeout(() => {
    inputElement.disabled = false;
    inputElement.focus();
    if (selectionStart !== null && selectionEnd !== null) {
      inputElement.setSelectionRange(selectionStart, selectionEnd);
    }
  }, 0);
}, true);


// クリップボードからの貼り付けイベントを捕捉し、対象がマスク入力の場合は非ASCII文字を含む場合に処理をキャンセルします。
document.body.addEventListener('paste', (event) => {
  if (!isTargetMaskInput(event.target)) return;

  const textToPaste = event.clipboardData?.getData('text/plain');
  if (textToPaste && nonAsciiRegex.test(textToPaste)) {
    event.preventDefault();
    event.stopPropagation();
  }
}, true);
