import { SUBJECTS, SUBJECT_ORDER } from '../../data/jamb';
import { MockExam } from './mock-exam';

export const metadata = {
    title: 'Free JAMB Mock Exam',
    description: 'Take a free timed JAMB CBT mock on Akada. Instant score, topic breakdown and an explanation for every question.'
};

export default function MockPage() {
    const subjects = SUBJECT_ORDER.map((id) => ({ id, ...SUBJECTS[id] }));
    return <MockExam subjects={subjects} />;
}
