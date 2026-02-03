package com.plagiarism.backend.service;

import com.plagiarism.backend.entity.Assignment;
import com.plagiarism.backend.entity.PlagiarismResult;
import com.plagiarism.backend.entity.Submission;
import com.plagiarism.backend.entity.User;
import com.plagiarism.backend.repository.AssignmentRepository;
import com.plagiarism.backend.repository.PlagiarismResultRepository;
import com.plagiarism.backend.repository.SubmissionRepository;
import com.plagiarism.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SubmissionService {

    private final SubmissionRepository submissionRepository;
    private final AssignmentRepository assignmentRepository;
    private final UserRepository userRepository;
    private final PlagiarismResultRepository plagiarismResultRepository;
    private final PlagiarismDetectionService plagiarismDetectionService;

    public Submission submitAssignment(Long assignmentId, String content, String studentEmail) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));

        Submission submission = Submission.builder()
                .content(content)
                .submittedAt(LocalDateTime.now())
                .student(student)
                .assignment(assignment)
                .build();

        Submission savedSubmission = submissionRepository.save(submission);

        // Perform Plagiarism Check against all other submissions for this assignment
        checkPlagiarism(savedSubmission, assignmentId);

        return savedSubmission;
    }

    private void checkPlagiarism(Submission newSubmission, Long assignmentId) {
        List<Submission> existingSubmissions = submissionRepository.findByAssignmentId(assignmentId);

        for (Submission existing : existingSubmissions) {
            // Don't compare with itself
            if (existing.getId().equals(newSubmission.getId())) {
                continue;
            }

            double similarity = plagiarismDetectionService.calculateSimilarity(
                    newSubmission.getContent(),
                    existing.getContent());

            // Store result if similarity > 0
            if (similarity >= 0) {
                PlagiarismResult result = PlagiarismResult.builder()
                        .submission(newSubmission)
                        .comparedWith(existing)
                        .similarityPercentage(similarity)
                        .build();
                plagiarismResultRepository.save(result);
            }
        }
    }

    public List<Submission> getMySubmissions(String email) {
        User student = userRepository.findByEmail(email).orElseThrow();
        return submissionRepository.findByStudentId(student.getId());
    }

    public List<Submission> getAssignmentSubmissions(Long assignmentId) {
        return submissionRepository.findByAssignmentId(assignmentId);
    }

    public List<PlagiarismResult> getPlagiarismResults(Long submissionId) {
        return plagiarismResultRepository.findBySubmissionId(submissionId);
    }
}
