import { Alert, Platform } from 'react-native';

// Yes/No question that works on phones and in the web build.
// React Native's Alert.alert does nothing on the web (react-native-web
// leaves it empty), so buttons inside it never run there. The web build
// uses the browser's own confirm box instead.
export function confirmAction(
  title: string,
  message: string,
  confirmText: string,
  onConfirm: () => void,
) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: confirmText, style: 'destructive', onPress: onConfirm },
  ]);
}
