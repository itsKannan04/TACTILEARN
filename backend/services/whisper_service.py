"""
Whisper service for speech-to-text conversion
"""

class WhisperService:
    """Service for converting audio to text using Whisper API"""
    
    def __init__(self, api_key: str):
        self.api_key = api_key
    
    def transcribe(self, audio_path: str) -> dict:
        """
        Transcribe audio file to text
        Args:
            audio_path: Path to audio file
        Returns:
            Dictionary with transcribed text and confidence
        """
        # TODO: Implement Whisper transcription
        pass
