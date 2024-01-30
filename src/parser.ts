import { CardType } from "./Question";

export class ParsedQuestionInfo {
    cardType: CardType;
    text: string;
    firstLineNum: number;
    lastLineNum: number;

    constructor(cardType: CardType, text: string, firstLineNum: number, lastLineNum: number) {
        this.cardType = cardType;
        this.text = text;
        this.firstLineNum = firstLineNum;
        this.lastLineNum = lastLineNum;
    }

    isQuestionLineNum(lineNum: number): boolean {
        return lineNum >= this.firstLineNum && lineNum <= this.lastLineNum;
    }
}

export function parseTextForInlineCode(str: string): string[] {
    const result: string[] = [] as string[];
    const len: number = str.length;
    let i: number = 0;
    while (i < len) {
        const startIdx: number = str.indexOf("`", i);
        if (startIdx >= 0) {
            // We found the start of some inline code, but check if any normal text before it
            if (startIdx > i) {
                // Normal text before the inline code
                result.push(str.substring(i, startIdx));
            }
            let endIdx: number;
            if ((startIdx + 1 < len) && (str[startIdx + 1] == "`")) {
                // We are starting with a double backquote, so we search for the matching end double backquote
                // (we don't care if there is an intervening single backquote)
                endIdx = str.indexOf("``", startIdx + 2) + 2;
            }
            else {
                endIdx = str.indexOf("`", startIdx + 2) + 1;
            }

            // Couldn't find the end delimiter; so extract till end of string
            if (endIdx < 0) endIdx = len;
            result.push(str.substring(startIdx, endIdx));
            i = endIdx;
        }
        else {
            // No inline code remaining
            result.push(str.substring(i));
            break;
        }
    }
    return result;
}

/**
 * Returns flashcards found in `text`
 *
 * @param text - The text to extract flashcards from
 * @param singlelineCardSeparator - Separator for inline basic cards
 * @param singlelineReversedCardSeparator - Separator for inline reversed cards
 * @param multilineCardSeparator - Separator for multiline basic cards
 * @param multilineReversedCardSeparator - Separator for multiline basic card
 * @returns An array of [CardType, card text, line number] tuples
 */
export function parseEx(
    text: string,
    singlelineCardSeparator: string,
    singlelineReversedCardSeparator: string,
    multilineCardSeparator: string,
    multilineReversedCardSeparator: string,
    convertHighlightsToClozes: boolean,
    convertBoldTextToClozes: boolean,
    convertCurlyBracketsToClozes: boolean,
): ParsedQuestionInfo[] {
    let cardText = "";
    const cards: ParsedQuestionInfo[] = [];
    let cardType: CardType | null = null;
    let firstLineNo = 0;
    let lastLineNo = 0;

    const lines: string[] = text.replaceAll("\r\n", "\n").split("\n");
    for (let i = 0; i < lines.length; i++) {
        const currentLine = lines[i];
        if (currentLine.length === 0) {
            if (cardType) {
                lastLineNo = i - 1;
                cards.push(new ParsedQuestionInfo(cardType, cardText, firstLineNo, lastLineNo));
                cardType = null;
            }

            cardText = "";
            continue;
        } else if (currentLine.startsWith("<!--") && !currentLine.startsWith("<!--SR:")) {
            while (i + 1 < lines.length && !currentLine.includes("-->")) i++;
            i++;
            continue;
        }

        if (cardText.length > 0) {
            cardText += "\n";
        } else if (cardText.length === 0) {
            // This could be the first line of a multi line question
            firstLineNo = i;
        }
        cardText += currentLine.trimEnd();

        if (
            currentLine.includes(singlelineReversedCardSeparator) ||
            currentLine.includes(singlelineCardSeparator)
        ) {
            cardType = lines[i].includes(singlelineReversedCardSeparator)
                ? CardType.SingleLineReversed
                : CardType.SingleLineBasic;
            cardText = lines[i];
            firstLineNo = i;
            if (i + 1 < lines.length && lines[i + 1].startsWith("<!--SR:")) {
                cardText += "\n" + lines[i + 1];
                i++;
            }
            lastLineNo = i;
            cards.push(new ParsedQuestionInfo(cardType, cardText, firstLineNo, lastLineNo));
            cardType = null;
            cardText = "";
        } else if (
            cardType === null &&
            ((convertHighlightsToClozes && /==.*?==/gm.test(currentLine)) ||
                (convertBoldTextToClozes && /\*\*.*?\*\*/gm.test(currentLine)) ||
                (convertCurlyBracketsToClozes && /{{.*?}}/gm.test(currentLine)))
        ) {
            cardType = CardType.Cloze;

            // Explicitly don't change firstLineNo, as we might not see the cloze markers on the first line
            // of a multi line cloze question. I.e. firstLineNo may be less than i;
        } else if (currentLine.trim() === multilineCardSeparator) {
            cardType = CardType.MultiLineBasic;
            // Explicitly don't change firstLineNo, as per above comment
        } else if (currentLine.trim() === multilineReversedCardSeparator) {
            cardType = CardType.MultiLineReversed;
            // Explicitly don't change firstLineNo, as per above comment
        } else if (currentLine.startsWith("```") || currentLine.startsWith("~~~")) {
            const codeBlockClose = currentLine.match(/`+|~+/)[0];
            while (i + 1 < lines.length && !lines[i + 1].startsWith(codeBlockClose)) {
                i++;
                cardText += "\n" + lines[i];
            }
            cardText += "\n" + codeBlockClose;
            i++;
        }
    }

    if (cardType && cardText) {
        lastLineNo = lines.length - 1;
        cards.push(new ParsedQuestionInfo(cardType, cardText, firstLineNo, lastLineNo));
    }

    return cards;
}
