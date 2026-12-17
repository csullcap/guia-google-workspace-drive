import type { QuizQuestionData } from '../../data/quizQuestions'

type Props = { data: QuizQuestionData; selected?: string; onSelect: (answer: string) => void }
export function QuizQuestion({ data, selected, onSelect }: Props) {
  return <fieldset className="quiz-question"><legend>{data.question}</legend><div className="quiz-options">
    {data.options.map((option) => <label key={option.id} className={selected === option.id ? 'is-selected' : ''}>
      <input type="radio" name={`question-${data.id}`} value={option.id} checked={selected === option.id} onChange={() => onSelect(option.id)} />
      <span className="option-letter">{option.id.toUpperCase()}</span><span>{option.text}</span><i aria-hidden="true">✓</i>
    </label>)}
  </div></fieldset>
}

