package com.plagiarism.backend.repository;

import com.plagiarism.backend.entity.PlagiarismResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PlagiarismResultRepository extends JpaRepository<PlagiarismResult, Long> {
    List<PlagiarismResult> findBySubmissionId(Long submissionId);
}
