import { expect } from 'chai';
import { isOddOrEven } from '../even-or-odd.js';

describe('Test isOddOrEven', function () {
    it('Should return undefined if other than string is passed', () => {
        expect(isOddOrEven(1)).to.be.undefined;
        expect(isOddOrEven(['string'])).to.be.undefined;
        expect(isOddOrEven({ name: 'bobby' })).to.be.undefined;
    });

    it('Should return even if string with even length is passed', () => {
        expect(isOddOrEven('Cute')).to.equal('even');
        expect(isOddOrEven('test')).to.equal('even');
    });

    it('Should return odd if string with odd length is passed', () => {
        expect(isOddOrEven('Dog')).to.equal('odd');
    });

    it('Should work normally with different strings', () => {
        expect(isOddOrEven('Cow')).to.equal('odd');
        expect(isOddOrEven('Horse')).to.equal('odd');
        expect(isOddOrEven('Pony')).to.equal('even');
    });

});