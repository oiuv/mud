import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {kuihua43Conditions, kuihua43Probe, readKuihua43Baseline, validateKuihua43Record} from './teaching_43_kuihua.mjs';
import {readTeaching43Source} from './teaching_43_contract.mjs';

test('frozen natural conversion evidence and reversible probe use the pre-fix teacher', () => {
    const [c] = kuihua43Conditions({}, readKuihua43Baseline);
    assert.equal(c.samples, 100);
    assert.equal(c.parameters.actor.properties.water, 0);
    assert.ok(!Object.hasOwn(c.parameters.actor.skills, 'kuihua-mogong'));
    const path = c.parameters.teacher.path.slice(1) + '.c';
    const source = readKuihua43Baseline(path);
    const [{offset, insert}] = kuihua43Probe(source, path).sites;
    const instrumented = source.slice(0, offset) + insert + source.slice(offset);
    assert.equal(instrumented.slice(0, offset) + instrumented.slice(offset + insert.length), source);
    const {raw, condition} = JSON.parse(readFileSync(new URL('./fixtures/teaching43_kuihua_golden.json', import.meta.url)));
    assert.doesNotThrow(() => validateKuihua43Record(raw, condition));
    assert.throws(() => validateKuihua43Record({teaching: []}, c));
    assert.deepEqual(kuihua43Conditions({}, readTeaching43Source), []);
    assert.deepEqual(kuihua43Probe(readTeaching43Source(path), path).sites, []);
});
