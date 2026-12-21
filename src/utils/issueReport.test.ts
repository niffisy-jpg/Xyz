import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildQuestionIssueUrl, GITHUB_ISSUES_URL } from './issueReport';

describe('GitHub question issue link', () => {
  it('prefills the verified repository issue URL with encoded subject and question details', () => {
    const url = new URL(buildQuestionIssueUrl({
      id: 'chem-42',
      subjectId: 'chem-electro',
      subjectName: 'เคมีไฟฟ้า',
      prompt: 'โจทย์มีเครื่องหมาย & และภาษาไทย',
    }));

    assert.equal(`${url.origin}${url.pathname}`, GITHUB_ISSUES_URL);
    assert.match(url.searchParams.get('title') ?? '', /เคมีไฟฟ้า/);
    assert.match(url.searchParams.get('body') ?? '', /chem-42/);
    assert.match(url.searchParams.get('body') ?? '', /เครื่องหมาย &/);
  });
});
