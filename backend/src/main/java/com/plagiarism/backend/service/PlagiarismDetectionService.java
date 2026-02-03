package com.plagiarism.backend.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

@Service
public class PlagiarismDetectionService {

    /**
     * Calculates the similarity percentage between two texts using Cosine
     * Similarity.
     * 
     * @param text1 First text
     * @param text2 Second text
     * @return Similarity percentage (0.0 to 100.0)
     */
    public double calculateSimilarity(String text1, String text2) {
        if (text1 == null || text2 == null || text1.trim().isEmpty() || text2.trim().isEmpty()) {
            return 0.0;
        }

        // 1. Tokenize and calculate word frequencies (Vector creation)
        Map<String, Integer> vector1 = getWordFrequencies(text1);
        Map<String, Integer> vector2 = getWordFrequencies(text2);

        // 2. Get all unique words from both texts
        Set<String> uniqueWords = new HashSet<>(vector1.keySet());
        uniqueWords.addAll(vector2.keySet());

        // 3. Calculate Dot Product and Magnitudes
        double dotProduct = 0.0;
        double magnitude1 = 0.0;
        double magnitude2 = 0.0;

        for (String word : uniqueWords) {
            int count1 = vector1.getOrDefault(word, 0);
            int count2 = vector2.getOrDefault(word, 0);

            dotProduct += count1 * count2;
            magnitude1 += Math.pow(count1, 2);
            magnitude2 += Math.pow(count2, 2);
        }

        magnitude1 = Math.sqrt(magnitude1);
        magnitude2 = Math.sqrt(magnitude2);

        if (magnitude1 == 0.0 || magnitude2 == 0.0) {
            return 0.0;
        }

        // 4. Calculate Cosine Similarity
        double cosineSimilarity = dotProduct / (magnitude1 * magnitude2);

        // Convert to percentage
        return cosineSimilarity * 100.0;
    }

    private Map<String, Integer> getWordFrequencies(String text) {
        Map<String, Integer> frequencies = new HashMap<>();
        // Normalize text: lowercase and remove non-alphanumeric characters (except
        // spaces)
        String cleanText = text.toLowerCase().replaceAll("[^a-zA-Z0-9\\s]", "");
        String[] tokens = cleanText.split("\\s+"); // Split by whitespace

        for (String token : tokens) {
            if (!token.isEmpty()) {
                frequencies.put(token, frequencies.getOrDefault(token, 0) + 1);
            }
        }
        return frequencies;
    }
}
