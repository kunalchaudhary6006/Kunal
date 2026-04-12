#!/usr/bin/env python3
import wave
import struct
import math

def generate_ambient_music(filename, duration=30):
    """Generate a simple ambient music loop"""
    sample_rate = 44100
    num_samples = sample_rate * duration
    
    # Music notes (in Hz)
    notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00]  # C, D, E, F, G, A
    
    audio_data = []
    
    for i in range(num_samples):
        t = i / sample_rate
        
        # Create ambient pad with multiple frequencies
        # Main melody
        note_index = int((t * 0.5) % len(notes))
        frequency = notes[note_index]
        
        # Add harmonics
        harmonic1 = frequency * 2
        harmonic2 = frequency * 0.5
        
        # Generate sample
        sample = 0
        
        # Main note with envelope
        envelope = math.sin((t % 1.0) * math.pi) * 0.3
        sample += math.sin(2 * math.pi * frequency * t) * envelope
        
        # Harmonics with lower amplitude
        sample += math.sin(2 * math.pi * harmonic1 * t) * 0.1
        sample += math.sin(2 * math.pi * harmonic2 * t) * 0.15
        
        # Add some reverb-like effect
        sample *= 0.6
        
        # Normalize and convert to 16-bit
        sample = max(-1, min(1, sample))
        audio_data.append(struct.pack('<h', int(sample * 32767)))
    
    # Write WAV file
    with wave.open(filename, 'wb') as wav_file:
        wav_file.setnchannels(1)  # Mono
        wav_file.setsampwidth(2)   # 16-bit
        wav_file.setframerate(sample_rate)
        wav_file.writeframes(b''.join(audio_data))
    
    print(f"Generated ambient music: {filename}")

if __name__ == "__main__":
    generate_ambient_music("c:/Users/kc800/Downloads/the-cube-tcw/the-cube/dist/ambient-music.wav")
