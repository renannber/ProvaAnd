import { Estilo } from './estilo';
import {describe,it, expect} from '@jest/globals';

describe('Estilo', () => {
  it('should be defined', () => {
    expect(new Estilo()).toBeDefined();
  });
});
