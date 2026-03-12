import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import * as handpose from '@tensorflow-models/handpose';
import * as fp from 'fingerpose';
import { victoryGesture, thumbsUpGesture, oneFingerUpGesture, heartGesture, thumbsDownGesture } from './gestures';
import { Camera, ChevronDown } from 'lucide-react';
import * as tf from '@tensorflow/tfjs';

function App() {
  const webcamRef = useRef<Webcam>(null);
  const [emoji, setEmoji] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [model, setModel] = useState<handpose.HandPose | null>(null);
  const detectInterval = useRef<number>();

  useEffect(() => {
    getAvailableCameras();
    return () => {
      if (detectInterval.current) {
        clearInterval(detectInterval.current);
      }
    };
  }, []);

  const getAvailableCameras = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(device => device.kind === 'videoinput');
      setDevices(videoDevices);

      const savedDeviceId = localStorage.getItem('selectedDevice');
      if (savedDeviceId && videoDevices.some(device => device.deviceId === savedDeviceId)) {
        setSelectedDevice(savedDeviceId);
      } else if (videoDevices.length > 0) {
        setSelectedDevice(videoDevices[0].deviceId);
      }
    } catch (err) {
      console.error('Error getting cameras:', err);
      setError('Failed to get available cameras');
    }
  };

  const runHandpose = async () => {
    try {
      await tf.ready();
      await tf.setBackend('webgl');
      
      const net = await handpose.load();
      setModel(net);
      setIsLoading(false);
    } catch (err) {
      console.error('Error loading model:', err);
      setError('Failed to load hand detection model. Please check your connection and try again.');
      setIsLoading(false);
    }
  };

  const detect = async () => {
    if (!model || !webcamRef.current?.video || webcamRef.current.video.readyState !== 4) {
      return;
    }

    try {
      const video = webcamRef.current.video;
      const hands = await model.estimateHands(video);

      if (hands.length > 0) {
        const GE = new fp.GestureEstimator([
          victoryGesture,
          thumbsUpGesture,
          oneFingerUpGesture,
          heartGesture,
          thumbsDownGesture
        ]);

        const gesture = await GE.estimate(hands[0].landmarks, 8);
        
        if (gesture.gestures.length > 0) {
          const result = gesture.gestures.reduce((prev, curr) => 
            prev.score > curr.score ? prev : curr
          );

          setTimeout(() => {
            switch (result.name) {
              case 'victory':
                setEmoji('✌🏻');
                break;
              case 'thumbs_up':
                setEmoji('👍🏻');
                break;
              case 'one_finger_up':
                setEmoji('➕');
                break;
              case 'heart':
                setEmoji('♥️');
                break;
              case 'thumbs_down':
                setEmoji('👎🏻');
                break;
              default:
                setEmoji('');
            }
          }, 100);
        } else {
          setEmoji('');
        }
      } else {
        setEmoji('');
      }
    } catch (err) {
      console.error('Detection error:', err);
    }
  };

  useEffect(() => {
    runHandpose();
  }, []);

  useEffect(() => {
    if (model && !detectInterval.current) {
      detectInterval.current = window.setInterval(detect, 100);
    }
    return () => {
      if (detectInterval.current) {
        clearInterval(detectInterval.current);
        detectInterval.current = undefined;
      }
    };
  }, [model]);

  useEffect(() => {
    // Reset detection interval when device changes
    if (detectInterval.current) {
      clearInterval(detectInterval.current);
      detectInterval.current = undefined;
    }
    if (model) {
      // Wait a bit for the new video stream to initialize
      setTimeout(() => {
        detectInterval.current = window.setInterval(detect, 100);
      }, 1000);
    }
    // Save selected device to localStorage
    if (selectedDevice) {
      localStorage.setItem('selectedDevice', selectedDevice);
    }
  }, [selectedDevice]);

  return (
    <div className="relative min-h-screen w-full bg-black">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
          <div className="text-center text-white">
            <Camera className="w-12 h-12 mb-4 animate-pulse mx-auto" />
            <p className="text-xl">Loading hand detection model...</p>
          </div>
        </div>
      )}
      
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
          <div className="text-center text-white max-w-md p-6">
            <p className="text-xl text-red-500">{error}</p>
          </div>
        </div>
      )}

      <Webcam
        ref={webcamRef}
        className="w-full h-screen object-cover mirror-mode"
        mirrored={true}
        videoConstraints={{
          deviceId: selectedDevice,
          width: 640,
          height: 480
        }}
      />
      
      <div className="absolute top-4 left-4 z-10">
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 bg-black/50 hover:bg-black/70 text-white px-4 py-2 rounded-lg backdrop-blur-sm transition-colors"
          >
            <Camera className="w-5 h-5" />
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-black/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
              {devices.map((device) => (
                <button
                  key={device.deviceId}
                  onClick={() => {
                    setSelectedDevice(device.deviceId);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left hover:bg-white/10 transition-colors ${
                    selectedDevice === device.deviceId ? 'text-blue-400' : 'text-white'
                  }`}
                >
                  {device.label || `Camera ${devices.indexOf(device) + 1}`}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {emoji && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <span className="text-[24rem] animate-bounce">{emoji}</span>
        </div>
      )}
    </div>
  );
}

export default App;