import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import ErrorNotice from "../components/ErrorNotice";
import RequireLogin from "../components/RequireLogin";
import SafeImage from "../components/SafeImage";
import {
  PAYMENT_LABEL,
  STATUS_LABEL,
  api,
  errorMessage,
  formatPrice,
  mediaUrl,
} from "../components/api";
import { DELIVERY_NOTE } from "../siteConfig";

const STEPS = ["pending", "processing", "completed"];

/* How to pay: loaded from the server, where the shop owner edits it. */
function PaymentPanel({ order }) {
  const [info, setInfo] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setError("");
    api(`/api/orders/${order.id}/payment-instructions/`)
      .then((d) => live && setInfo(d))
      .catch((err) => live && setError(errorMessage(err)));
    return () => {
      live = false;
    };
  }, [order.id, order.payment_status, attempt]);

  if (error) {
    return (
      <section className="panel">
        <ErrorNotice message={`Couldn't load payment details. ${error}`} onRetry={() => setAttempt((a) => a + 1)} />
      </section>
    );
  }
  if (!info) {
    return <section className="panel"><p className="muted">Loading payment details…</p></section>;
  }

  const paid = info.payment_status === "paid";

  return (
    <section className="panel">
      <h2>{info.label}</h2>

      {paid ? (
        <p>Payment received. Thank you!</p>
      ) : info.method === "whatsapp" ? (
        <>
          <p className="muted">
            To pay <strong>{formatPrice(info.amount)}</strong> for order <strong>{info.reference}</strong>,
            send us your order on WhatsApp. We'll confirm payment with you in the chat.
          </p>

          {info.whatsapp_url ? (
            <a className="btn" href={info.whatsapp_url} target="_blank" rel="noopener noreferrer">
              Send order on WhatsApp
            </a>
          ) : (
            <div className="notice notice--error">
              <p>
                WhatsApp isn't set up yet. Please <Link to="/contact">contact us</Link> and quote{" "}
                <strong>{info.reference}</strong>.
              </p>
            </div>
          )}

          {info.instructions && <p className="muted pre">{info.instructions}</p>}
        </>
      ) : (
        <p className="muted pre">{info.instructions || "Awaiting payment."}</p>
      )}
    </section>
  );
}

function OrderDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const justPlaced = Boolean(state?.placed);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setError("");
    api(`/api/orders/${id}/`)
      .then(setOrder)
      .catch((err) => setError(err.status === 404 ? "We couldn't find that order." : errorMessage(err)));
  }, [id, attempt]);

  if (error) {
    return <ErrorNotice message={error} onRetry={error.includes("couldn't find") ? undefined : () => setAttempt((a) => a + 1)} />;
  }
  if (!order) return <p className="muted">Loading…</p>;

  const cancelled = order.status === "cancelled";
  const stepIndex = STEPS.indexOf(order.status);

  return (
    <>
      {justPlaced && (
        <div className="success" role="status">
          <span className="success__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </span>
          <div>
            <h2>Order received!</h2>
            <p>
              Thank you{order.full_name ? `, ${order.full_name.split(" ")[0]}` : ""}. Your order{" "}
              <strong>{order.reference}</strong> is in.{" "}
              {order.payment_method === "whatsapp"
                ? "Tap “Send order on WhatsApp” below so we can confirm payment with you."
                : "We'll be in touch."}
            </p>
          </div>
        </div>
      )}

      <div className="cart">
        <div>
          {/* ---------- status tracker ---------- */}
          {cancelled ? (
            <div className="notice"><p>This order was cancelled.</p></div>
          ) : (
            <ol className="tracker" aria-label="Order progress">
              {STEPS.map((s, i) => (
                <li key={s} className={i <= stepIndex ? "is-done" : ""}>
                  {STATUS_LABEL[s]}
                </li>
              ))}
            </ol>
          )}

          {!cancelled && <PaymentPanel order={order} />}

          {/* ---------- items ---------- */}
          <section className="panel">
            <h2>Items</h2>
            <ul className="cart__list">
              {order.order_items.map((item) => (
                <li key={item.id} className="cart__row cart__row--order">
                  <div className="cart__img"><SafeImage src={mediaUrl(item.product.image)} fallback="—" /></div>
                  <div className="cart__info">
                    <h3>{item.product.product_name}</h3>
                    <p className="muted">{item.quantity} × {formatPrice(item.price)}</p>
                  </div>
                  <div className="cart__line">{formatPrice(Number(item.price) * item.quantity)}</div>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- delivery ---------- */}
          {order.address && (
            <section className="panel">
              <h2>Delivery details</h2>
              <p className="addr">
                {order.full_name}<br />
                {order.address}<br />
                {order.city}{order.postal_code ? `, ${order.postal_code}` : ""}<br />
                {order.phone}
              </p>
              {order.notes && <p className="muted small pre">Notes: {order.notes}</p>}
              <p className="muted small">{DELIVERY_NOTE}</p>
            </section>
          )}
        </div>

        <aside className="summary">
          <h2>{order.reference}</h2>
          <dl>
            <div><dt>Status</dt><dd><span className={`badge badge--${order.status}`}>{STATUS_LABEL[order.status]}</span></dd></div>
            <div><dt>Placed</dt><dd>{new Date(order.created_at).toLocaleDateString()}</dd></div>
            <div><dt>Payment</dt><dd>{PAYMENT_LABEL[order.payment_method]}</dd></div>
            <div><dt>Payment status</dt><dd className="cap">{order.payment_status}</dd></div>
          </dl>
          <div className="summary__total">
            <span>Total</span>
            <strong>{formatPrice(order.total)}</strong>
          </div>
          <p className="muted small">
            Questions? <Link to="/contact">Contact us</Link>.
          </p>
          <Link to="/categories" className="btn btn--block">Keep shopping</Link>
          <Link to="/orders" className="summary__more">All my orders</Link>
        </aside>
      </div>
    </>
  );
}

export default function OrderPage() {
  return (
    <main className="page">
      <Link to="/orders" className="page__back">← My orders</Link>
      <RequireLogin message="Log in to view this order.">
        <OrderDetails />
      </RequireLogin>
    </main>
  );
}
