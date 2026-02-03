package com.plagiarism.backend.controller;

import com.plagiarism.backend.entity.PlagiarismResult;
import com.plagiarism.backend.entity.Submission;
import com.plagiarism.backend.service.SubmissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/submissions")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class SubmissionController {

    private final SubmissionService submissionService;

    @PostMapping("/{assignmentId}")
    public ResponseEntity<Submission> submitAssignment(
            @PathVariable Long assignmentId,
            @RequestBody Map<String, String> payload, // Expect content in body
            Authentication authentication) {
        String content = payload.get("content");
        return ResponseEntity.ok(submissionService.submitAssignment(assignmentId, content, authentication.getName()));
    }

    @GetMapping("/my")
    public ResponseEntity<List<Submission>> getMySubmissions(Authentication authentication) {
        return ResponseEntity.ok(submissionService.getMySubmissions(authentication.getName()));
    }

    @GetMapping("/assignment/{assignmentId}")
    public ResponseEntity<List<Submission>> getAssignmentSubmissions(@PathVariable Long assignmentId) {
        return ResponseEntity.ok(submissionService.getAssignmentSubmissions(assignmentId));
    }

    @GetMapping("/{submissionId}/report")
    public ResponseEntity<List<PlagiarismResult>> getPlagiarismReport(@PathVariable Long submissionId) {
        return ResponseEntity.ok(submissionService.getPlagiarismResults(submissionId));
    }
}
