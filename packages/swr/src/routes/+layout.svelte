<script lang="ts">
import './global.css'
let { children } = $props()
</script>

<nav>
	<ul>
		<li>
			<a href="/">Home</a>
		</li>
		<li>
			<a href="/keys">Keys</a>
		</li>
		<li>
			<a href="/outage">Outage</a>
		</li>
		<li>
			<a href="/pokemon">Pokemon</a>
		</li>
		<li>
			<a href="/post">Post</a>
		</li>
		<li>
			<a href="/raffle">Raffle</a>
		</li>
		<li>
			<a href="/social">Social</a>
		</li>
		<li>
			<a href="/time">Time</a>
		</li>
	</ul>
</nav>

{@render children()}
