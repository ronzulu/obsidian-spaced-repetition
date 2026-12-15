# Including Blank Lines in Flashcards

By default, multi-line flashcards can not contain blank lines either within the question or answer part of the card.
Similarly, [Cloze](cloze-cards.md) type flashcards cannot have blank lines anywhere within the card.
This is because blank lines are recognized as the end of flashcard text.

!!! note "Multi-line flashcards"

    The term "multi-line" is a shorthand for referring to both [Multi-line Basic](q-and-a-cards.md#multi-line-basic) and
    [Multi-line Bidirectional](q-and-a-cards.md#multi-line-bidirectional) type flashcards.
    The information in this section applies to both types.

## Settings for Blank Lines

If blank lines need to be included, then flashcard [settings](../user-options.md#flashcard-separators)
need to be changed.

There are two separate settings that can be changed, depending on the location within flashcards you wish to have blank lines.

| Flashcard Type          | Location of Blank Lines                                             | Setting                                                                                                    |
| ----------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Multi-line              | Within the question                                                 | `Characters denoting the start of clozes and multiline flashcards`<br/>(Hereafter, referred to as `start`) |
| Multi-line              | Within the answer                                                   | `Characters denoting the end of clozes and multiline flashcards`<br/>(Hereafter, referred to as `end`)     |
| [Cloze](cloze-cards.md) | Before the first [cloze deletion](./cloze-cards.md#cloze-deletions) | `start`                                                                                                    |
| [Cloze](cloze-cards.md) | After the first [cloze deletion](./cloze-cards.md#cloze-deletions)  | `end`                                                                                                      |

If blank lines will only be present in the answer part of flashcards, then only the `end` setting would need to be set. For example, it could be set to `+++`.

If blank lines could be present in either the question or answer part of flashcards or anywhere within a [cloze deletion](./cloze-cards.md#cloze-deletions),
then the `start` setting could be set to `--->` and the end setting set to `<---`.

Note that the `start` and `end` may be the same string (e.g. both `+++`).

!!! warning "Global Edit Required"

    Note that after changing this you have to manually edit any flashcards you already have.

## Including a Table in the Flashcard Answer

!!! note "Obsidian requires a blank line before a table for it to be displayed correctly."

    Without it, Obsidian displays it just as text and not correctly formatted.

    ![table-with-no-preceding-blank-line](https://github.com/user-attachments/assets/daed1309-3b38-4d14-bb42-b302efda96df)

    And with a blank line after the `?` and before the table, it is displays correctly on the obsidian page.
    However, as by default a blank line signifies the end of the multi-line card, it will not render correctly during a review.
    ![table-with-preceding-blank-line](https://github.com/user-attachments/assets/beef90b7-324e-4876-b10b-055a4d23d41f)

To include the blank line, the
`end` [setting](../user-options.md#flashcard-separators)
needs to be changed. Then that character sequence added as a line after the end of the flashcard text. For example:

![table-with-preceding-blank-line+++](https://github.com/user-attachments/assets/954fd7fc-6d5f-4315-b40e-2192664c3962)

Now the card is displayed correctly during a review.

![table-with-preceding-blank-line-review](https://github.com/user-attachments/assets/3bff8d25-f91f-4bc0-b922-7471d6b60869)

## Including Blank Lines in a Cloze Flashcard

With `Convert ==highlights== to clozes` enabled in [settings](../user-options.md#flashcard-separators)
and the `end` marker set to `+++`,
we can have blank lines in a cloze flashcard. E.g.

![cloze-with-blank-lines](https://github.com/user-attachments/assets/f9d6f123-3378-41cb-9c93-2b061856c81d)

As there are 3 clozes defined, three separate cards will be generated for review.
One card, for example is:

![cloze-with-blank-lines-front1](https://github.com/user-attachments/assets/6b939d46-b93a-4a67-96d4-6985ccafb76e)

And after `Show Answer` is clicked, the following is displayed:

![cloze-with-blank-lines-answer](https://github.com/user-attachments/assets/225abd90-20a4-4e29-abb3-36beb61388d7)

## Blank Lines Before a Cloze or on the Question Side

If blank lines appear **before** the first [cloze deletion](./cloze-cards.md#cloze-deletions) (or on the question side
of a multiline card) then the `start` marker needs to be set.

In the following examples, `start` and `end` markers are assumed to have both been set to. `+++`,
and this is used to wrap the card.

This is an example of a cloze card with blank lines before the first cloze deletion.

```md
+++
help sb (to) do sth

| verb | pattern | example |
| ---- | ------- | ------- |
| help | to optional | help me (to) write |

> Can you ==help me (to) write== a newspaper ad?
+++
```

!!! note "Annotation"

    ![cloze-annotated](https://github.com/user-attachments/assets/505cbfcd-e657-47bd-8ae7-e47933976a6b)

Or a multiline Q/A with a table on the question side:

```md
+++
Patterns:

| verb | pattern |
| ---- | ------- |
| help | help sb (to) do |

Prompt: Can you ______ a newspaper ad?
?
Can you help me (to) write a newspaper ad?
+++
```

## Single-line cards

[Single-line Basic](q-and-a-cards.md#single-line-basic) (denoted by `::`) and [Single-line Bidirectional](q-and-a-cards.md#single-line-bidirectional) (denoted by `:::`)
cards do not require start/end markers.
