public sealed interface Notification
    permits EmailNotification, SMSNotification, PushNotification {
    void send(String message);
}

record EmailNotification(String address) implements Notification {
    @Override public void send(String message) {
        System.out.println("Email to " + address + ": " + message);
    }
}

record SMSNotification(String phone) implements Notification {
    @Override public void send(String message) {
        System.out.println("SMS to " + phone + ": " + message);
    }
}

record PushNotification(String deviceToken) implements Notification {
    @Override public void send(String message) {
        System.out.println("Push to " + deviceToken + ": " + message);
    }
}
