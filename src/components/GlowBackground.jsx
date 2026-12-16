export default function GlowBackground() {
    return (
    <div className="grid-light-layer" aria-hidden="true">
        <span className="grid-beam beam-h beam-h-1" />
        <span className="grid-beam beam-h beam-h-2" />
        <span className="grid-beam beam-v beam-v-1" />
        <span className="grid-beam beam-v beam-v-2" />
    </div>
    )
}
