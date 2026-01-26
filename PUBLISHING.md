# Publishing to GitHub Packages

This repository is configured to automatically publish to GitHub Packages when a new version tag is pushed.

## How to Publish a New Version

### 1. Update the version number

```bash
# For patch releases (bug fixes): 1.0.0 -> 1.0.1
npm version patch

# For minor releases (new features): 1.0.0 -> 1.1.0
npm version minor

# For major releases (breaking changes): 1.0.0 -> 2.0.0
npm version major
```

This will:
- Update the version in `package.json`
- Create a git commit with the version bump
- Create a git tag (e.g., `v1.0.1`)

### 2. Push the tag to GitHub

```bash
git push --follow-tags
```

Or push the tag explicitly:

```bash
git push origin v1.0.1
```

### 3. Automatic Publishing

The GitHub Action will automatically:
1. Run tests
2. Build the project
3. Publish to GitHub Packages

You can monitor the progress in the **Actions** tab of your repository.

## Installing the Published Package

### For users of the package:

1. **Create or update `.npmrc` file** in your project root:
   ```
   @zachflower:registry=https://npm.pkg.github.com
   ```

2. **Authenticate with GitHub Packages** (one-time setup):
   ```bash
   # Create a Personal Access Token with 'read:packages' scope at:
   # https://github.com/settings/tokens
   
   # Login to GitHub Packages
   npm login --scope=@zachflower --auth-type=legacy --registry=https://npm.pkg.github.com
   ```
   
   When prompted, use:
   - Username: Your GitHub username
   - Password: Your Personal Access Token (PAT)
   - Email: Your GitHub email

3. **Install the package**:
   ```bash
   npm install @zachflower/eval-plus-plus
   ```

## Manual Publishing (if needed)

If you need to publish manually instead of using the GitHub Action:

```bash
# Build the project
npm run build

# Login to GitHub Packages (if not already logged in)
npm login --scope=@zachflower --auth-type=legacy --registry=https://npm.pkg.github.com

# Publish
npm publish
```

## Package Configuration

The `package.json` includes:

```json
{
  "name": "@zachflower/eval-plus-plus",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  }
}
```

The `.npmrc` file contains:
```
@zachflower:registry=https://npm.pkg.github.com
```

This ensures the package is published to and installed from GitHub Packages.

## Troubleshooting

### "Permission denied" when publishing
- Make sure you have write access to the repository
- The GitHub Action uses `GITHUB_TOKEN` which should have the necessary permissions

### "Package already exists"
- You cannot republish the same version
- Bump the version number and try again

### Users can't install the package
- Make sure they've added the `.npmrc` configuration
- They need to authenticate with GitHub Packages (see installation steps above)
- They need at least read access to the repository (for private repos)

## References

- [GitHub Packages Documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)
- [npm version Documentation](https://docs.npmjs.com/cli/v9/commands/npm-version)
