export interface TocEntry {
	depth: number
	id: string
	text: string
}

interface Node {
	children?: Node[]
	data?: object
	depth?: number
	type: string
	value?: string
}

function toText(node: Node): string {
	return node.value ?? node.children?.map(toText).join('') ?? ''
}

/**
 * Gives `h2` and `h3` headings an `id` and exposes them to the layout as `toc`.
 * Signatures are cut at their first type: `Model.set(id: ID) => Promise<DATA>` becomes `Model.set` with the id `model-set`.
 */
export function remarkToc() {
	return (tree: Node, file: { data: { fm?: Record<string, unknown> } }) => {
		const headings = tree.children!.filter(
			(node) => node.type === 'heading' && (node.depth === 2 || node.depth === 3),
		)

		;(file.data.fm ??= {}).toc = headings.map((node): TocEntry => {
			// mdsvex has already escaped `<` and `>` as entities, so `&` marks a type too
			const text = toText(node)
				.split(/[&<:=(]/)[0]
				.trim()
			const id = text.toLowerCase().replace(/\W+/g, '-')
			node.data = { hProperties: { id } }
			return { depth: node.depth!, id, text }
		})
	}
}
