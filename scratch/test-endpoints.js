async function runTests() {
  const BASE_URL = 'http://localhost:5174';
  let passed = 0;
  let failed = 0;

  function assert(condition, name, details = '') {
    if (condition) {
      console.log(`✅ [PASS] ${name}`);
      passed++;
    } else {
      console.error(`❌ [FAIL] ${name}: ${details}`);
      failed++;
    }
  }

  console.log('--- 1. Testing Health Endpoint ---');
  try {
    const healthRes = await fetch(`${BASE_URL}/api/health`);
    const healthData = await healthRes.json();
    assert(healthRes.status === 200, 'Health endpoint status 200');
    assert(healthData.status === 'ok', 'Health status is ok');
  } catch (err) {
    assert(false, 'Health endpoint reachable', err.message);
  }

  console.log('\n--- 2. Testing Application Validation (Empty Body) ---');
  try {
    const emptyRes = await fetch(`${BASE_URL}/api/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    const emptyData = await emptyRes.json();
    assert(emptyRes.status === 400, 'Empty body returns 400');
    assert(Boolean(emptyData.errors?.name), 'Requires name error');
    assert(Boolean(emptyData.errors?.email), 'Requires email error');
    assert(Boolean(emptyData.errors?.phone), 'Requires phone error');
    assert(Boolean(emptyData.errors?.team), 'Requires team error');
  } catch (err) {
    assert(false, 'Empty body test', err.message);
  }

  console.log('\n--- 3. Testing Institutional Email Validation ---');
  try {
    const invalidEmailRes = await fetch(`${BASE_URL}/api/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jane Doe',
        email: 'janedoe@gmail.com',
        phone: '9876543210',
        team: 'Tech'
      })
    });
    const invalidEmailData = await invalidEmailRes.json();
    assert(invalidEmailRes.status === 400, 'Non-VIT email returns 400');
    assert(invalidEmailData.errors?.email?.includes('@vitbhopal.ac.in'), 'Email error specifies @vitbhopal.ac.in');
  } catch (err) {
    assert(false, 'Email test', err.message);
  }

  console.log('\n--- 4. Testing Indian Phone Validation ---');
  try {
    const invalidPhoneRes = await fetch(`${BASE_URL}/api/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jane Doe',
        email: 'jane.doe2024@vitbhopal.ac.in',
        phone: '12345',
        team: 'Tech'
      })
    });
    const invalidPhoneData = await invalidPhoneRes.json();
    assert(invalidPhoneRes.status === 400, 'Invalid phone returns 400');
    assert(Boolean(invalidPhoneData.errors?.phone), 'Phone error returned');
  } catch (err) {
    assert(false, 'Phone test', err.message);
  }

  console.log('\n--- 5. Testing Team Whitelist Validation ---');
  try {
    const invalidTeamRes = await fetch(`${BASE_URL}/api/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jane Doe',
        email: 'jane.doe2024@vitbhopal.ac.in',
        phone: '9876543210',
        team: 'MarketingAndSales'
      })
    });
    const invalidTeamData = await invalidTeamRes.json();
    assert(invalidTeamRes.status === 400, 'Invalid team returns 400');
    assert(Boolean(invalidTeamData.errors?.team), 'Team error returned');
  } catch (err) {
    assert(false, 'Team test', err.message);
  }

  console.log('\n--- 6. Testing Valid Application Submission 1 ---');
  let app1Id = '';
  try {
    const valid1Res = await fetch(`${BASE_URL}/api/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Aarav Sharma',
        email: 'aarav.sharma2024@vitbhopal.ac.in',
        phone: '+91 9876543210',
        team: 'Tech'
      })
    });
    const valid1Data = await valid1Res.json();
    assert(valid1Res.status === 201, 'Valid submission returns 201');
    assert(valid1Data.success === true, 'Success is true');
    assert(Boolean(valid1Data.data?.id), 'Unique ID returned');
    app1Id = valid1Data.data?.id;
  } catch (err) {
    assert(false, 'Valid submission 1', err.message);
  }

  console.log('\n--- 7. Testing Valid Application Submission 2 (Append verification) ---');
  try {
    const valid2Res = await fetch(`${BASE_URL}/api/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Priya Patel',
        email: 'priya.patel2023@vitbhopal.ac.in',
        phone: '8765432109',
        team: 'Design'
      })
    });
    const valid2Data = await valid2Res.json();
    assert(valid2Res.status === 201, 'Second submission returns 201');
    assert(valid2Data.success === true, 'Second success is true');

    // Verify both are present via GET /api/applications
    const getRes = await fetch(`${BASE_URL}/api/applications`);
    const getData = await getRes.json();
    assert(Array.isArray(getData.data), 'Applications list is array');
    const ids = getData.data.map(a => a.id);
    assert(ids.includes(app1Id), 'First application is preserved');
    assert(ids.includes(valid2Data.data.id), 'Second application is appended');
  } catch (err) {
    assert(false, 'Valid submission 2 and preservation', err.message);
  }

  console.log('\n--- 8. Testing Chatbot Endpoint: Club Journey & Overview ---');
  try {
    const chat1Res = await fetch(`${BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'What is GSoC Innovators Club?' })
    });
    const chat1Data = await chat1Res.json();
    assert(chat1Res.status === 200, 'Chat 1 returns 200');
    assert(chat1Data.data.reply.includes('VIT Bhopal University'), 'Mentions VIT Bhopal University');
    assert(chat1Data.data.reply.includes('open-source') || chat1Data.data.reply.includes('technical community'), 'Mentions open-source technical community');
  } catch (err) {
    assert(false, 'Chat 1 test', err.message);
  }

  console.log('\n--- 9. Testing Chatbot Endpoint: Codefest 2.0 & Offline Finale (700 participants) ---');
  try {
    const chat2Res = await fetch(`${BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'How many participants attended the offline finale of Codefest?' })
    });
    const chat2Data = await chat2Res.json();
    assert(chat2Res.status === 200, 'Chat 2 returns 200');
    assert(chat2Data.data.reply.includes('700'), 'Mentions 700 participants');
    assert(chat2Data.data.reply.includes('36-hour'), 'Mentions 36-hour overnight hackathon');
  } catch (err) {
    assert(false, 'Chat 2 test', err.message);
  }

  console.log('\n--- 10. Testing Chatbot Endpoint: How can I join & CTA ---');
  try {
    const chat3Res = await fetch(`${BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'How can I join the club?' })
    });
    const chat3Data = await chat3Res.json();
    assert(chat3Res.status === 200, 'Chat 3 returns 200');
    assert(chat3Data.data.cta?.url === '/join-club', 'Chat 3 provides /join-club CTA');
    assert(chat3Data.data.reply.includes('Tech') && chat3Data.data.reply.includes('Research'), 'Lists available teams');
  } catch (err) {
    assert(false, 'Chat 3 test', err.message);
  }

  console.log('\n--- 11. Testing Chatbot Endpoint: Non-hallucination on unknown query ---');
  try {
    const chat4Res = await fetch(`${BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'What is the secret recipe for cafeteria samosas?' })
    });
    const chat4Data = await chat4Res.json();
    assert(chat4Res.status === 200, 'Chat 4 returns 200');
    assert(chat4Data.data.reply.includes('do not have that information'), 'Correctly refuses unknown info without hallucinating');
  } catch (err) {
    assert(false, 'Chat 4 test', err.message);
  }

  console.log(`\n========================================`);
  console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log(`========================================`);

  if (failed > 0) process.exit(1);
}

runTests();
