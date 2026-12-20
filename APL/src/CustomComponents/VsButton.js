import React from 'react';

function disabled() {
	//alert("disabled");
}

/*
 * Enabled  : light blue (same as every other primary button in the app)
 * Disabled : dark grey
 * Optional props.selected: disabled-looking but in light cyan (used for the current T20/ODI choice)
 * Optional props.small   : compact size
 */
export default function VsButton(props) {
var bSTyle = {padding: props.small ? "4px 16px" : "9px 22px", margin: "4px 2px", color: '#0B3552', fontSize: props.small ? '14px' : '15px', fontWeight: 700, letterSpacing: '.01em',
	fontFamily: '"Barlow Semi Condensed", "Barlow", sans-serif', borderRadius: 999, border: 'none', cursor: 'pointer',
	boxShadow: '0 4px 12px rgba(11,53,82,.2)', transition: 'transform .15s ease, box-shadow .15s ease',
	background: 'linear-gradient(135deg, #5EC1F2 0%, #4DB8F0 100%)', lineHeight: 1.4};
let handler=disabled;
if (props.disabled) {
	bSTyle.cursor = 'not-allowed';
	bSTyle.boxShadow = 'none';
	if (props.selected) {
		bSTyle.background = '#CFF6FF';
		bSTyle.color = '#0A5C8A';
		bSTyle.boxShadow = 'inset 0 0 0 2px #4DD0E1';
	} else {
		bSTyle.background = '#5F6B73';
		bSTyle.color = '#E4E8EB';
	}
} else {
	if (props.onClick)
		handler=props.onClick
}

if (props.align == null)
	return(<button style={bSTyle} disabled={!!props.disabled} onClick={handler} >{props.name}</button>);
else
	return (
	<div align={props.align}>
		<button style={bSTyle} disabled={!!props.disabled} onClick={handler} >{props.name}</button>
	</div>
	)
}
