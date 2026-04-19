let uploadedFile = null;
let chart = null;

// Drag & Drop functionality
const uploadArea = document.querySelector('.upload-area');
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});
uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});
uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        document.getElementById('fileInput').files = files;
        handleFileUpload(files[0]);
    }
});

// File input change
document.getElementById('fileInput').addEventListener('change', (e) => {
    if (e.target.files[0]) {
        handleFileUpload(e.target.files[0]);
    }
});

function handleFileUpload(file) {
    if (file.size > 10 * 1024 * 1024) {
        alert('File too large! Max 10MB');
        return;
    }
    
    uploadedFile = file;
    document.querySelector('.upload-section').style.display = 'none';
    document.getElementById('loading').style.display = 'block';
    
    // Simulate AI processing
    setTimeout(() => {
        processDocument();
    }, 3000);
}

function processDocument() {
    // Simulate AI analysis with realistic forgery detection features
    const analysis = simulateAIAnalysis();
    
    displayResults(analysis);
    document.getElementById('loading').style.display = 'none';
    document.getElementById('results').style.display = 'block';
}

function simulateAIAnalysis() {
    // Realistic forgery detection features
    const features = {
        fontConsistency: Math.random() > 0.7 ? 0.92 : 0.45,
        signatureMatch: Math.random() > 0.6 ? 0.88 : 0.32,
        pixelAnomalies: Math.random() > 0.65 ? 0.15 : 0.78,
        textAlignment: Math.random() > 0.75 ? 0.95 : 0.41,
        metadataTamper: Math.random() > 0.8 ? 0.05 : 0.67,
        edgeSharpness: Math.random() > 0.7 ? 0.89 : 0.23
    };
    
    // Calculate forgery probability
    const forgeryScore = Object.values(features).reduce((sum, val) => {
        return sum + (1 - val);
    }, 0) / Object.keys(features).length;
    
    const isForged = forgeryScore > 0.5;
    const confidence = Math.min(95, 70 + Math.random() * 25);
    
    return {
        isForged,
        confidence: isForged ? confidence : 100 - confidence,
        forgeryScore: Math.round(forgeryScore * 100),
        features
    };
}

function displayResults(analysis) {
    // Update main result
    const confidencePercent = Math.round(analysis.confidence);
    document.getElementById('confidenceFill').style.width = confidencePercent + '%';
    document.getElementById('confidenceText').textContent = confidencePercent + '%';
    
    const badge = document.getElementById('resultBadge');
    if (analysis.isForged) {
        badge.textContent = 'FORGED';
        badge.className = 'badge forged';
        badge.innerHTML = '<i class="fas fa-exclamation-triangle"></i> FORGED';
    } else {
        badge.textContent = 'AUTHENTIC';
        badge.className = 'badge authentic';
        badge.innerHTML = '<i class="fas fa-check-circle"></i> AUTHENTIC';
    }
    
    // Generate explanations
    generateExplanations(analysis);
    
    // Create feature importance chart
    createFeatureChart(analysis.features);
}

function generateExplanations(analysis) {
    const explanations = [];
    const explanationsList = document.getElementById('explanationList');
    
    if (analysis.isForged) {
        explanations.push("🔴 High pixel anomalies detected (unusual noise patterns)");
        explanations.push("🔴 Signature doesn't match expected characteristics");
        explanations.push("🔴 Font inconsistencies across document");
        explanations.push("🔴 Metadata shows signs of tampering");
    } else {
        explanations.push("✅ Consistent font usage throughout");
        explanations.push("✅ Signature matches authentic patterns");
        explanations.push("✅ No pixel-level anomalies");
        explanations.push("✅ Clean metadata, no tampering detected");
    }
    
    explanationsList.innerHTML = explanations.map(exp => 
        `<li class="explanation-item">${exp}</li>`
    ).join('');
}

function createFeatureChart(features) {
    const ctx = document.getElementById('featureChart').getContext('2d');
    
    if (chart) chart.destroy();
    
    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(features),
            datasets: [{
                label: 'Forgery Risk',
                data: Object.values(features).map(v => (1-v)*100),
                backgroundColor: 'rgba(255, 107, 107, 0.7)',
                borderColor: 'rgba(255, 107, 107, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: { display: true, text: 'Forgery Risk (%)' }
                }
            },
            plugins: {
                legend: { display: false },
                title: { display: true, text: 'Feature Analysis' }
            }
        }
    });
}

function downloadReport() {
    const analysis = simulateAIAnalysis(); // Fresh analysis for report
    const report = `
DocForge AI - Forgery Detection Report
=====================================
Generated: ${new Date().toLocaleString()}

FINAL RESULT: ${analysis.isForged ? 'FORGED' : 'AUTHENTIC'}
Confidence: ${Math.round(analysis.confidence)}%

DETAILED ANALYSIS:
${Object.entries(analysis.features).map(([key, value]) => 
    `${key.replace(/([A-Z])/g, ' $1').toUpperCase()}: ${(value*100).toFixed(1)}%`
).join('\n')}

${analysis.isForged ? '⚠️  DOCUMENT SHOWS SIGNS OF FORGERY' : '✅ DOCUMENT APPEARS AUTHENTIC'}
    `;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `docforge-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}