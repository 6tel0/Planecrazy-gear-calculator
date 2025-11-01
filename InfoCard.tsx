/* components/InfoCard.tsx - minimal placeholder */
export const InfoCard = ({ title, description, icon }: { title: string; description: string; icon?: any }) => (
  <div className="bg-card p-4 rounded border">
    <h3 className="font-semibold">{title}</h3>
    <p className="text-sm">{description}</p>
  </div>
);
export default InfoCard;
