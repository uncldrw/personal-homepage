type Node = {
	type: string;
	tagName?: string;
	properties?: Record<string, unknown>;
	children?: Node[];
	value?: string;
};

const mapping: Record<string, string> = {
	src: 'dataSrc',
	title: 'dataTitle',
	allow: 'dataAllow',
	referrerPolicy: 'dataReferrerpolicy',
	sandbox: 'dataSandbox',
	width: 'dataWidth',
	height: 'dataHeight',
	dataService: 'dataService'
};

function stringify(value: unknown): string {
	return Array.isArray(value) ? value.join(' ') : String(value);
}

function convert(node: Node): Node {
	const props = node.properties ?? {};
	const properties: Record<string, unknown> = { dataConsentEmbed: '' };
	for (const [from, to] of Object.entries(mapping)) {
		if (props[from] !== undefined && props[from] !== null) properties[to] = stringify(props[from]);
	}
	if (props.allowFullScreen) properties.dataAllowfullscreen = '';
	return {
		type: 'element',
		tagName: 'div',
		properties,
		children: [
			{
				type: 'element',
				tagName: 'p',
				properties: {},
				children: [
					{ type: 'text', value: 'Externer Inhalt – wird erst nach Ihrer Einwilligung geladen.' }
				]
			}
		]
	};
}

function walk(node: Node) {
	if (!node.children) return;
	node.children = node.children.map((child) => {
		if (child.type === 'element' && child.tagName === 'iframe' && child.properties?.src) {
			return convert(child);
		}
		walk(child);
		return child;
	});
}

export function rehypeConsentEmbeds() {
	return (tree: Node) => walk(tree);
}
