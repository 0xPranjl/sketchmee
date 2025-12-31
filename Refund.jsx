import React from "react";
import "./About.css"; // create this file in the same folder
const Refund = () => {
  return (
    <div className="refund-container">
      <h1 className="refund-title">Refund Policy</h1>

      <section>
        <h2>Returns</h2>
        <p>
          Our policy lasts <strong>30 days</strong>. If 30 days have gone by since your purchase, unfortunately we can’t offer you a refund or exchange.
        </p>
        <p>
          To be eligible for a return, your painting must be in the same condition that you received it. It must also be in the original packaging.
        </p>
     

      
        <p>To complete your return, we require a receipt or proof of purchase.</p>
      

       
      </section>

      <section>
        <h2>Refunds </h2>
        <p>
          Once your return is received and inspected, we will send you an email to notify you that we have received your returned item. 
          We will also notify you of the approval or rejection of your refund.
        </p>
        <p>
          If approved, your refund will be processed, and a credit will automatically be applied to your credit card or original method of payment 
          within a certain number of days.
        </p>
      </section>

      <section>
        <h2>Late or Missing Refunds (if applicable)</h2>
        <ul>
          <li>If you haven’t received a refund yet, first check your bank account again.</li>
          <li>Then contact your credit card company — it may take some time before your refund is officially posted.</li>
          <li>Next, contact your bank — there is often some processing time before a refund is posted.</li>
        </ul>
        <p>
          If you’ve done all of this and you still have not received your refund yet, please contact us at{" "}
          <a href="mailto:ceo@sketchmee.in" className="link">ceo@sketchmee.in</a>.
        </p>
      </section>

   
   

      <section>
        <h2>Gifts</h2>
        <p>
          If the item was marked as a gift when purchased and shipped directly to you, you’ll receive a gift credit for the value of your return. 
          Once the returned item is received, a gift certificate will be mailed to you.
        </p>
        <p>
          If the item wasn’t marked as a gift when purchased, or the gift giver had the order shipped to themselves to give to you later, 
          we will send a refund to the gift giver and they will find out about your return.
        </p>
      </section>

      <section>
        <h2>Shipping</h2>
        <p>
          To return your product, you should mail your product to:
          <br />
          <strong>Near Vishwavidyalay metro station Delhi India</strong>
        </p>
        <p>
          You will be responsible for paying for your own shipping costs for returning your item. 
          Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
        </p>
        <p>
          Depending on where you live, the time it may take for your exchanged product to reach you may vary.
        </p>
        <p>
          If you are shipping an item over ₹6,000 in value, we recommend using a trackable shipping service or purchasing shipping insurance. 
          We don’t guarantee that we will receive your returned item.
        </p>
      </section>

      <footer className="refund-footer">
        <p>© {new Date().getFullYear()} Sketchmee. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Refund;
