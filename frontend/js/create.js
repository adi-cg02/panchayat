let selectedCategory = '';
let mediaRecorder;
let audioChunks = [];
let audioBase64 = null;
let isRecording = false;

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth();
    if (!user) return;

    // Category Selection
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedCategory = btn.getAttribute('data-val');
        });
    });

    // Voice Recording Logic
    const recordBtn = document.getElementById('record-btn');
    const recordText = document.getElementById('record-text');
    const clearAudioBtn = document.getElementById('clear-audio-btn');
    const previewContainer = document.getElementById('audio-preview-container');
    const audioPreview = document.getElementById('audio-preview');

    recordBtn.addEventListener('click', async () => {
        if (isRecording) {
            // Stop recording
            mediaRecorder.stop();
            isRecording = false;
            recordBtn.classList.remove('recording');
            recordText.textContent = 'Record Voice Note';
            recordBtn.querySelector('.material-icons').textContent = 'mic';
        } else {
            // Start recording
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                mediaRecorder = new MediaRecorder(stream);
                audioChunks = [];

                mediaRecorder.addEventListener("dataavailable", event => {
                    audioChunks.push(event.data);
                });

                mediaRecorder.addEventListener("stop", () => {
                    const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                    const audioUrl = URL.createObjectURL(audioBlob);
                    audioPreview.src = audioUrl;
                    previewContainer.classList.remove('hidden');
                    
                    // Convert to base64
                    const reader = new FileReader();
                    reader.readAsDataURL(audioBlob);
                    reader.onloadend = function() {
                        audioBase64 = reader.result;
                    }
                    
                    // Stop tracks
                    stream.getTracks().forEach(track => track.stop());
                });

                mediaRecorder.start();
                isRecording = true;
                recordBtn.classList.add('recording');
                recordText.textContent = 'Recording... click to stop';
                recordBtn.querySelector('.material-icons').textContent = 'stop';
                
            } catch (err) {
                alert('Microphone access denied or not available.');
                console.error(err);
            }
        }
    });

    clearAudioBtn.addEventListener('click', () => {
        audioBase64 = null;
        audioPreview.src = '';
        previewContainer.classList.add('hidden');
    });

    // Form Submission
    const form = document.getElementById('create-complaint-form');
    const submitBtn = document.getElementById('submit-btn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (!selectedCategory) {
            alert('Please select a category.');
            return;
        }

        const title = document.getElementById('complaint-title').value;
        const description = document.getElementById('complaint-desc').value;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        try {
            await api.post('/complaints', {
                title,
                category: selectedCategory,
                description,
                audioNote: audioBase64,
                userName: user.name,
                userId: user.id
            });
            alert('Complaint submitted successfully!');
            window.location.href = 'dashboard.html';
        } catch (err) {
            alert('Error: ' + err.message);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit Complaint';
        }
    });
});
