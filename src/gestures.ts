import { Finger, FingerCurl, FingerDirection, GestureDescription } from 'fingerpose';

export const victoryGesture = new GestureDescription('victory');
victoryGesture.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
victoryGesture.addCurl(Finger.Middle, FingerCurl.NoCurl, 1.0);
victoryGesture.addCurl(Finger.Ring, FingerCurl.FullCurl, 1.0);
victoryGesture.addCurl(Finger.Pinky, FingerCurl.FullCurl, 1.0);
victoryGesture.addDirection(Finger.Index, FingerDirection.VerticalUp, 0.7);
victoryGesture.addDirection(Finger.Middle, FingerDirection.VerticalUp, 0.7);

export const thumbsUpGesture = new GestureDescription('thumbs_up');
thumbsUpGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
thumbsUpGesture.addDirection(Finger.Thumb, FingerDirection.VerticalUp, 0.7);
thumbsUpGesture.addCurl(Finger.Index, FingerCurl.FullCurl, 1.0);
thumbsUpGesture.addCurl(Finger.Middle, FingerCurl.FullCurl, 1.0);
thumbsUpGesture.addCurl(Finger.Ring, FingerCurl.FullCurl, 1.0);
thumbsUpGesture.addCurl(Finger.Pinky, FingerCurl.FullCurl, 1.0);

export const oneFingerUpGesture = new GestureDescription('one_finger_up');
oneFingerUpGesture.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
oneFingerUpGesture.addDirection(Finger.Index, FingerDirection.VerticalUp, 0.7);
oneFingerUpGesture.addCurl(Finger.Thumb, FingerCurl.FullCurl, 1.0);
oneFingerUpGesture.addCurl(Finger.Middle, FingerCurl.FullCurl, 1.0);
oneFingerUpGesture.addCurl(Finger.Ring, FingerCurl.FullCurl, 1.0);
oneFingerUpGesture.addCurl(Finger.Pinky, FingerCurl.FullCurl, 1.0);

export const heartGesture = new GestureDescription('heart');

// Условия для первой руки
heartGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
heartGesture.addDirection(Finger.Thumb, FingerDirection.DiagonalDownLeft, 0.8);
heartGesture.addCurl(Finger.Index, FingerCurl.HalfCurl, 1.0);
heartGesture.addDirection(Finger.Index, FingerDirection.HorizontalLeft, 0.8);
heartGesture.addCurl(Finger.Middle, FingerCurl.HalfCurl, 1.0);
heartGesture.addDirection(Finger.Middle, FingerDirection.HorizontalLeft, 0.8);
heartGesture.addCurl(Finger.Ring, FingerCurl.HalfCurl, 1.0);
heartGesture.addDirection(Finger.Ring, FingerDirection.HorizontalLeft, 0.8);
heartGesture.addCurl(Finger.Pinky, FingerCurl.HalfCurl, 1.0);
heartGesture.addDirection(Finger.Pinky, FingerDirection.HorizontalLeft, 0.8);

// Условия для второй руки
heartGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
heartGesture.addDirection(Finger.Thumb, FingerDirection.DiagonalDownRight, 0.8);
heartGesture.addCurl(Finger.Index, FingerCurl.HalfCurl, 1.0);
heartGesture.addDirection(Finger.Index, FingerDirection.HorizontalRight, 0.8);
heartGesture.addCurl(Finger.Middle, FingerCurl.HalfCurl, 1.0);
heartGesture.addDirection(Finger.Middle, FingerDirection.HorizontalRight, 0.8);
heartGesture.addCurl(Finger.Ring, FingerCurl.HalfCurl, 1.0);
heartGesture.addDirection(Finger.Ring, FingerDirection.HorizontalRight, 0.8);
heartGesture.addCurl(Finger.Pinky, FingerCurl.HalfCurl, 1.0);
heartGesture.addDirection(Finger.Pinky, FingerDirection.HorizontalRight, 0.8);

export const thumbsDownGesture = new GestureDescription('thumbs_down');
thumbsDownGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
thumbsDownGesture.addDirection(Finger.Thumb, FingerDirection.VerticalDown, 0.7);
thumbsDownGesture.addCurl(Finger.Index, FingerCurl.FullCurl, 1.0);
thumbsDownGesture.addCurl(Finger.Middle, FingerCurl.FullCurl, 1.0);
thumbsDownGesture.addCurl(Finger.Ring, FingerCurl.FullCurl, 1.0);
thumbsDownGesture.addCurl(Finger.Pinky, FingerCurl.FullCurl, 1.0);