/* components/CalculationDisplay.tsx - minimal placeholder */
interface Props { teeth: number; anglePerTooth: number; halfAngle: number; radius: number; offset: number; }
export const CalculationDisplay = (props: Props) => {
  return (
    <div className="bg-card p-4 rounded">
      <div>Teeth: {props.teeth}</div>
      <div>Angle / tooth: {props.anglePerTooth.toFixed(2)}</div>
      <div>Radius: {props.radius.toFixed(2)}</div>
      <div>Offset: {props.offset.toFixed(3)}</div>
    </div>
  );
};
export default CalculationDisplay;
