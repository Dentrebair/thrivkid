import type { LessonItem } from "../engine/types";
import { InstructionLesson } from "./InstructionLesson";
import { OddOneOutLesson } from "./OddOneOutLesson";
import { RecognitionLesson } from "./RecognitionLesson";
import { SequenceLesson } from "./SequenceLesson";
import { SpatialLesson } from "./SpatialLesson";
import { SpellingLesson } from "./SpellingLesson";
import { WritingLesson } from "./WritingLesson";
import type { EngineProps } from "./shared";

/** Picks the engine from the item's `kind`. The only place that branches on lesson type. */
export function LessonEngine(props: EngineProps<LessonItem>) {
  const { item } = props;
  switch (item.kind) {
    case "recognition":
      return <RecognitionLesson {...props} item={item} />;
    case "spatial":
      return <SpatialLesson {...props} item={item} />;
    case "instruction":
      return <InstructionLesson {...props} item={item} />;
    case "sequence":
      return <SequenceLesson {...props} item={item} />;
    case "spelling":
      return <SpellingLesson {...props} item={item} />;
    case "odd-one-out":
      return <OddOneOutLesson {...props} item={item} />;
    case "writing":
      return <WritingLesson {...props} item={item} />;
  }
}
