class OrderStatusUpdateSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=Order.Status.choices)
    reason = serializers.CharField(required=False, allow_blank=True)

    def validate_status(self, value):
        if value == Order.Status.CANCELLED and not self.initial_data.get("reason"):
            raise serializers.ValidationError("Reason is required for cancellation")
        return value
