# apps/orders/filters.py
import django_filters
from .models import Order


class OrderFilter(django_filters.FilterSet):
    status = django_filters.ChoiceFilter(choices=Order.Status.choices)
    min_total = django_filters.NumberFilter(field_name="total", lookup_expr="gte")
    max_total = django_filters.NumberFilter(field_name="total", lookup_expr="lte")
    created_after = django_filters.DateTimeFilter(field_name="created_at", lookup_expr="gte")
    created_before = django_filters.DateTimeFilter(field_name="created_at", lookup_expr="lte")
    customer_email = django_filters.CharFilter(field_name="customer__email", lookup_expr="icontains")
    has_notes = django_filters.BooleanFilter(field_name="notes", lookup_expr="gt", method="filter_has_notes")

    def filter_has_notes(self, queryset, name, value):
        if value:
            return queryset.exclude(notes="")
        return queryset.filter(notes="")

    class Meta:
        model = Order
        fields = ["status", "min_total", "max_total", "created_after", "created_before"]
