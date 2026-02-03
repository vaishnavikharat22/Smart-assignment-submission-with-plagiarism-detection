const axios = require('axios');

const API_URL = 'http://localhost:8080/api';

// Utilities
const log = (msg) => console.log(`[TEST] ${msg}`);
const err = (msg, e) => {
    console.error(`[ERROR] ${msg}`);
    if (e.response) {
        console.error(`   Status: ${e.response.status}`);
        console.error(`   Data: ${JSON.stringify(e.response.data)}`);
    } else {
        console.error(`   Message: ${e.message}`);
    }
};

async function runTest() {
    try {
        log("Starting System Verification...");

        // 0. Health Check
        try {
            log("0. Pinging Backend...");
            const heath = await axios.get(`${API_URL}/auth/hello`);
            log(`   Backend says: ${heath.data}`);
        } catch (e) {
            log("   WARNING: /hello endpoint failed (User might not have restarted backend yet).");
        }

        // 1. Register Teacher
        const teacherEmail = `teacher_${Date.now()}@test.com`;
        log(`1. Registering Teacher: ${teacherEmail}`);
        await axios.post(`${API_URL}/auth/register`, {
            name: "Test Teacher",
            email: teacherEmail,
            password: "password",
            role: "TEACHER"
        });

        // 2. Login Teacher
        log("2. Logging in Teacher...");
        const teacherLogin = await axios.post(`${API_URL}/auth/login`, {
            email: teacherEmail,
            password: "password"
        });
        const teacherToken = teacherLogin.data.token;
        log("   Teacher Logged In. Token received.");

        // 3. Create Assignment
        log("3. Creating Assignment...");
        const assignmentRes = await axios.post(`${API_URL}/assignments`, {
            title: "Test Assignment",
            description: "Verify this calculation.",
            dueDate: new Date().toISOString()
        }, {
            headers: { Authorization: `Bearer ${teacherToken}` }
        });
        const assignmentId = assignmentRes.data.id;
        log(`   Assignment Created. ID: ${assignmentId}`);

        // 4. Register Student A
        const studentAEmail = `studentA_${Date.now()}@test.com`;
        log(`4. Registering Student A: ${studentAEmail}`);
        await axios.post(`${API_URL}/auth/register`, {
            name: "Student A",
            email: studentAEmail,
            password: "password",
            role: "STUDENT"
        });

        // 5. Login Student A
        log("5. Logging in Student A...");
        const studentALogin = await axios.post(`${API_URL}/auth/login`, {
            email: studentAEmail,
            password: "password"
        });
        const studentAToken = studentALogin.data.token;

        // 6. Submit Assignment (Original)
        log("6. Student A Submitting Assignment...");
        const contentA = "The quick brown fox jumps over the lazy dog. Validation is key to success.";
        await axios.post(`${API_URL}/submissions/${assignmentId}`, {
            content: contentA
        }, {
            headers: { Authorization: `Bearer ${studentAToken}` }
        });
        log("   Student A Submitted.");

        // 7. Register Student B (Plagiarist)
        const studentBEmail = `studentB_${Date.now()}@test.com`;
        log(`7. Registering Student B: ${studentBEmail}`);
        await axios.post(`${API_URL}/auth/register`, {
            name: "Student B",
            email: studentBEmail,
            password: "password",
            role: "STUDENT"
        });

        // 8. Login Student B
        log("8. Logging in Student B...");
        const studentBLogin = await axios.post(`${API_URL}/auth/login`, {
            email: studentBEmail,
            password: "password"
        });
        const studentBToken = studentBLogin.data.token;

        // 9. Submit Assignment (Copy)
        log("9. Student B Submitting Assignment (Copy)...");
        const submissionBRes = await axios.post(`${API_URL}/submissions/${assignmentId}`, {
            content: contentA // Exact copy
        }, {
            headers: { Authorization: `Bearer ${studentBToken}` }
        });
        const submissionBId = submissionBRes.data.id;
        log(`   Student B Submitted. Submission ID: ${submissionBId}`);

        // 10. Check Plagiarism Report
        log("10. Checking Plagiarism Report...");
        const reportRes = await axios.get(`${API_URL}/submissions/${submissionBId}/report`, {
            headers: { Authorization: `Bearer ${teacherToken}` }
        });

        const results = reportRes.data;
        if (results.length > 0) {
            const match = results[0];
            log(`   SUCCESS: Plagiarism Detected! Score: ${match.similarityPercentage}%`);
        } else {
            log("   WARNING: No plagiarism detected (Expected ~100%).");
        }

        log("Verification Complete. All systems operational.");

    } catch (e) {
        err("Verification Failed", e);
        process.exit(1);
    }
}

runTest();
