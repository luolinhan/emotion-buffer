import { getOrdersAction } from '@/lib/actions';

const ITEM_LABELS: Record<string, string> = {
  membership_month: '月卡会员',
  human_reply: '真人认真回复',
};

const STATUS_LABELS: Record<string, string> = {
  pending: '待支付',
  paid: '已支付',
  refunded: '已退款',
  cancelled: '已取消',
};

export default async function OrdersPage() {
  const orders = await getOrdersAction();

  return (
    <div className="mobile-container">
      <div className="px-4 pt-6 pb-4 border-b border-border">
        <h1 className="text-xl font-bold text-foreground">我的订单</h1>
      </div>
      <div className="flex-1 px-4 py-4 space-y-3">
        {orders.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">暂无订单</div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="card-base space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium text-foreground">{ITEM_LABELS[order.item_type] || order.item_type}</div>
                  <div className="text-xs text-muted-foreground mt-1">订单号：{order.id}</div>
                </div>
                <span className="text-sm text-primary font-medium">{STATUS_LABELS[order.status] || order.status}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">金额</span>
                <span className="font-bold text-foreground">¥{order.amount}</span>
              </div>
              <div className="text-xs text-muted-foreground">创建时间：{order.created_at}</div>
              {order.paid_at && (
                <div className="text-xs text-muted-foreground">支付时间：{order.paid_at}</div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}