# The knot in the cover

A trefoil is a closed curve that crosses itself three times in a simple projection. The cover uses 278 ellipses to give the curve thickness. The [generator](./knot.mjs) has no dependencies.

![Detail of the cover](../assets/signature.svg)

1. Sample the curve once around the loop. For each point, take a tiny step forward to estimate its tangent.
2. Imagine a circular slice perpendicular to the tangent. Viewed from the front, the slice becomes an ellipse. Its width changes along the curve and its height depends on how much the tangent points toward the viewer.
3. Give even the thinnest slices a little height to keep the surface continuous. Draw distant slices first so that nearby ones cover them.

Try `node studio/knot.mjs 48` for a more open weave. The command prints just the ellipses. Replace the contents of the `orbit` group in a **copy** of [the cover](../assets/signature.svg) to see them with the original gradients.

Run `node --test studio/knot.test.mjs` to check the geometry against both published layouts. The cover uses a short CSS animation and respects the system’s reduced motion preference.
